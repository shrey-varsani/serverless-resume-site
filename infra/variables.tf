# Input variables to keep resource names and region easy to customize.

variable "project_name" {
  description = "Name prefix used to name AWS resources for this resume site."
  type        = string
  default     = "serverless-resume-site"
}

variable "aws_region" {
  description = "AWS region where the serverless resume site will be deployed."
  type        = string
  default     = "us-east-1"
}
