# Terraform (AWS af-south-1)

- `bootstrap/`: creates the state bucket. Run once per AWS account.
- `modules/`: reusable pieces (network, storage; database and Redis wait on R-09).
- `envs/dev`, `envs/prod`: one root per environment.

```sh
# once
terraform -chdir=bootstrap init
terraform -chdir=bootstrap apply -var state_bucket_name=<unique-name>

# per environment
cp envs/dev/backend.hcl.example envs/dev/backend.hcl   # set the bucket
terraform -chdir=envs/dev init -backend-config=backend.hcl
terraform -chdir=envs/dev plan
```
