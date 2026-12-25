# Terraform settings and cloud provider configuration.
# No remote backend is configured here so state stays local and
# validation can run offline without AWS credentials.

terraform {
  required_version = ">= 1.5.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region

  # Tags applied automatically to every resource that supports tagging.
  default_tags {
    tags = {
      Project   = var.project_name
      ManagedBy = "Terraform"
    }
  }
}
