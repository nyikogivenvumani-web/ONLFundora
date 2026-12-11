# VPC base. Subnets, NAT and security groups are added in Phase 1.

variable "name" { type = string }
variable "cidr_block" { type = string }

resource "aws_vpc" "this" {
  cidr_block           = var.cidr_block
  enable_dns_support   = true
  enable_dns_hostnames = true
  tags                 = { Name = var.name }
}

output "vpc_id" { value = aws_vpc.this.id }
