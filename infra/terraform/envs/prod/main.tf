terraform {
  required_version = ">= 1.10"
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 6.0" }
  }
  # Bucket comes from backend.hcl: terraform init -backend-config=backend.hcl
  backend "s3" {
    key          = "fundora/prod/terraform.tfstate"
    region       = "af-south-1"
    encrypt      = true
    use_lockfile = true
  }
}

provider "aws" {
  region = "af-south-1" # T-01
  default_tags {
    tags = { Project = "fundora", Environment = "prod", ManagedBy = "terraform" }
  }
}

variable "name_prefix" {
  type    = string
  default = "fundora-prod"
}

module "network" {
  source     = "../../modules/network"
  name       = var.name_prefix
  cidr_block = "10.20.0.0/16"
}

module "storage" {
  source      = "../../modules/storage"
  bucket_name = "${var.name_prefix}-documents"
}

# Not yet: PostgreSQL + pgvector and Redis on EC2/containers (F-16), waiting on R-09.
