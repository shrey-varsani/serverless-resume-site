# Core AWS serverless architecture for the Serverless Resume Site:
#   1. S3 bucket configured to host the static frontend (frontend/dist/)
#   2. DynamoDB table (on-demand) storing the visitor counter
#   3. CloudWatch log group, IAM role, and minimal policy for Lambda
#   4. Lambda function (Node.js 20) pointing to zipped backend/handler.js
#   5. API Gateway HTTP API (v2) routing GET /views to the Lambda function

locals {
  lambda_function_name = "${var.project_name}-visitor-counter"
}

# -----------------------------------------------------------------------------
# 1. Static Frontend Hosting (Amazon S3)
# -----------------------------------------------------------------------------
# Stores the built static files from frontend/dist/.
# Note: S3 bucket names must be globally unique across all AWS accounts,
# so set a unique project_name before running terraform apply.
resource "aws_s3_bucket" "frontend" {
  bucket = "${var.project_name}-frontend"
}

# Enable static website hosting and serve index.html as the default page.
resource "aws_s3_bucket_website_configuration" "frontend" {
  bucket = aws_s3_bucket.frontend.id

  index_document {
    suffix = "index.html"
  }

  error_document {
    key = "index.html"
  }
}

# Keep ACL-based public access blocked (modern AWS best practice), while
# allowing the read-only bucket policy below so browsers can load the site.
# When CloudFront is added later, all four flags can be set back to true.
resource "aws_s3_bucket_public_access_block" "frontend" {
  bucket = aws_s3_bucket.frontend.id

  block_public_acls       = true
  ignore_public_acls      = true
  block_public_policy     = false
  restrict_public_buckets = false
}

# Allow anyone on the internet to read (GET) objects in the frontend bucket.
resource "aws_s3_bucket_policy" "frontend_public_read" {
  bucket = aws_s3_bucket.frontend.id

  # Ensure the public access block settings are applied before attaching the policy.
  depends_on = [aws_s3_bucket_public_access_block.frontend]

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid       = "PublicReadGetObject"
        Effect    = "Allow"
        Principal = "*"
        Action    = "s3:GetObject"
        Resource  = "${aws_s3_bucket.frontend.arn}/*"
      }
    ]
  })
}

# -----------------------------------------------------------------------------
# 2. Visitor Counter Database (Amazon DynamoDB)
# -----------------------------------------------------------------------------
# Serverless NoSQL table storing the visitor count item(s).
# PAY_PER_REQUEST scales automatically and avoids paying for idle capacity.
resource "aws_dynamodb_table" "visitor_count" {
  name         = "${var.project_name}-visitor-count"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  attribute {
    name = "id"
    type = "S"
  }
}

# -----------------------------------------------------------------------------
# 3. Lambda Logging & Minimal IAM Permissions
# -----------------------------------------------------------------------------
# Explicit log group so we can set retention and scope IAM permissions tightly.
resource "aws_cloudwatch_log_group" "visitor_counter" {
  name              = "/aws/lambda/${local.lambda_function_name}"
  retention_in_days = 14
}

# Execution role that lets AWS Lambda assume this identity when invoked.
resource "aws_iam_role" "lambda_exec" {
  name = "${var.project_name}-lambda-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = {
          Service = "lambda.amazonaws.com"
        }
        Action = "sts:AssumeRole"
      }
    ]
  })
}

# Least-privilege policy: only read/update this table and write to this log group.
resource "aws_iam_policy" "lambda_minimal" {
  name        = "${var.project_name}-lambda-policy"
  description = "Allows the visitor counter Lambda to read/update DynamoDB and write CloudWatch logs."

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "DynamoDBReadAndUpdate"
        Effect = "Allow"
        Action = [
          "dynamodb:GetItem",
          "dynamodb:UpdateItem"
        ]
        Resource = aws_dynamodb_table.visitor_count.arn
      },
      {
        Sid    = "CloudWatchLogsWrite"
        Effect = "Allow"
        Action = [
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ]
        Resource = "${aws_cloudwatch_log_group.visitor_counter.arn}:*"
      }
    ]
  })
}

# Attach the minimal policy to the Lambda execution role.
resource "aws_iam_role_policy_attachment" "lambda_minimal" {
  role       = aws_iam_role.lambda_exec.name
  policy_arn = aws_iam_policy.lambda_minimal.arn
}

# -----------------------------------------------------------------------------
# 4. Visitor Counter Function (AWS Lambda)
# -----------------------------------------------------------------------------
# Runs backend/handler.js (exported as `handler`) on Node.js 20.
# Placeholder zip path: before running terraform apply, zip backend/handler.js
# into backend/handler.zip (for example: zip -j backend/handler.zip backend/handler.js).
# You can also uncomment source_code_hash once backend/handler.zip exists so
# Terraform detects code changes automatically.
resource "aws_lambda_function" "visitor_counter" {
  function_name = local.lambda_function_name
  role          = aws_iam_role.lambda_exec.arn
  runtime       = "nodejs20.x"
  handler       = "handler.handler"

  filename = "${path.module}/../backend/handler.zip"
  # source_code_hash = filebase64sha256("${path.module}/../backend/handler.zip")

  timeout     = 10
  memory_size = 128

  # Pass the table name via env var so the handler never needs to hardcode it.
  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.visitor_count.name
    }
  }

  depends_on = [
    aws_iam_role_policy_attachment.lambda_minimal,
    aws_cloudwatch_log_group.visitor_counter,
  ]
}

# -----------------------------------------------------------------------------
# 5. Public API Endpoint (API Gateway HTTP API v2)
# -----------------------------------------------------------------------------
# Lightweight HTTP API that exposes GET /views to the browser.
resource "aws_apigatewayv2_api" "visitor_api" {
  name          = "${var.project_name}-api"
  protocol_type = "HTTP"

  cors_configuration {
    allow_origins = ["*"] # Narrow this to your site domain in production.
    allow_methods = ["GET", "OPTIONS"]
    allow_headers = ["Content-Type"]
  }
}

# Connects API Gateway to the visitor counter Lambda function.
resource "aws_apigatewayv2_integration" "lambda" {
  api_id                 = aws_apigatewayv2_api.visitor_api.id
  integration_type       = "AWS_PROXY"
  integration_method     = "POST"
  integration_uri        = aws_lambda_function.visitor_counter.invoke_arn
  payload_format_version = "2.0"
}

# Maps GET /views requests to the Lambda integration above.
resource "aws_apigatewayv2_route" "get_views" {
  api_id    = aws_apigatewayv2_api.visitor_api.id
  route_key = "GET /views"
  target    = "integrations/${aws_apigatewayv2_integration.lambda.id}"
}

# Default stage with auto-deploy enabled so route changes go live immediately.
resource "aws_apigatewayv2_stage" "default" {
  api_id      = aws_apigatewayv2_api.visitor_api.id
  name        = "$default"
  auto_deploy = true
}

# Explicitly grants this API Gateway route permission to invoke the Lambda.
resource "aws_lambda_permission" "apigw_invoke" {
  statement_id  = "AllowAPIGatewayInvokeGetViews"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.visitor_counter.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.visitor_api.execution_arn}/*/GET/views"
}

# -----------------------------------------------------------------------------
# Helpful Outputs (shown after a future terraform apply)
# -----------------------------------------------------------------------------
output "frontend_bucket_name" {
  description = "S3 bucket where frontend/dist/ files should be uploaded."
  value       = aws_s3_bucket.frontend.id
}

output "frontend_website_endpoint" {
  description = "Public HTTP endpoint for the S3 static website."
  value       = aws_s3_bucket_website_configuration.frontend.website_endpoint
}

output "dynamodb_table_name" {
  description = "DynamoDB table storing the visitor count."
  value       = aws_dynamodb_table.visitor_count.name
}

output "views_api_url" {
  description = "Full URL for the visitor counter GET /views endpoint."
  value       = "${trimsuffix(aws_apigatewayv2_stage.default.invoke_url, "/")}/views"
}
