# Flask and Express Deployment using Kubernetes

## Introduction

In this assignment, I deployed a Flask backend and Express frontend using Docker and Kubernetes.

I used Minikube to run Kubernetes on my local computer.

## Tools Used

* Docker
* Kubernetes
* Minikube
* kubectl
* Flask
* Express

## Project Structure

```text
project/
├── backend/
├── frontend/
└── k8s/
```

## Step 1: Start Minikube

```bash
minikube start --driver=docker --cpus=2 --memory=4096
```

Check Minikube:

```bash
minikube status
```

## Step 2: Build Docker Images

Build the backend image:

```bash
cd backend
docker build -t flask-backend .
```

Build the frontend image:

```bash
cd ../frontend
docker build -t express-frontend .
```

## Step 3: Deploy on Kubernetes

Apply the Kubernetes files:

```bash
kubectl apply -f k8s/
```

## Step 4: Check Pods

```bash
kubectl get pods
```

The pods should show `Running`.

## Step 5: Check Services

```bash
kubectl get services
```

## Step 6: Open the Application

For the frontend:

```bash
kubectl port-forward svc/frontend-service 3000:3000
```

Then open:

```text
http://localhost:3000
```

For the backend:

```bash
kubectl port-forward svc/backend-service 5000:5000
```

Then open:

```text
http://localhost:5000
```

## Useful Commands

Check pods:

```bash
kubectl get pods
```

Check services:

```bash
kubectl get svc
```

Check logs:

```bash
kubectl logs <pod-name>
```

Stop Minikube:

```bash
minikube stop
```

## Result

The Flask backend and Express frontend were deployed successfully using Kubernetes and Minikube.

## Conclusion

In this assignment, I learned the basic use of Docker, Kubernetes, Minikube and kubectl for deploying applications.
