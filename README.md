# Flask + Node.js Application — Kubernetes Deployment

This project demonstrates how to containerize and deploy a **Flask backend** and **Node.js frontend** application using **Docker and Kubernetes**.

The application is divided into two services:

* **Backend** — Flask/Python API
* **Frontend** — Node.js application
* **Kubernetes** — Manages and deploys both services

---

## 📁 Project Structure

```text
flaskp/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
│
├── k8s/
│   ├── backend-deployment.yaml
│   ├── backend-service.yaml
│   ├── frontend-deployment.yaml
│   └── frontend-service.yaml
│
└── README.md
```

---

# 🚀 Technologies Used

* Python
* Flask
* Node.js
* Docker
* Kubernetes
* kubectl
* Minikube

---

# 🏗️ Application Architecture

```text
                  ┌──────────────────────┐
                  │       Browser        │
                  └──────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │   Frontend Service   │
                  │     Node.js App      │
                  └──────────┬───────────┘
                             │
                             │ API Request
                             ▼
                  ┌──────────────────────┐
                  │   Backend Service    │
                  │     Flask API        │
                  └──────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │    Backend Pod       │
                  │    Flask Container   │
                  └──────────────────────┘
```

---

# 📋 Prerequisites

Install the following tools before running the project:

* Docker
* Kubernetes
* kubectl
* Minikube

Verify the installations:

```bash
docker --version
```

```bash
kubectl version --client
```

```bash
minikube version
```

---

# 1. Clone the Repository

Clone the project and move into the project directory:

```bash
git clone <repository-url>
```

```bash
cd flaskp
```

---

# 2. Backend Setup

The backend is a Flask application located in:

```text
backend/
```

The backend contains:

```text
backend/
├── app.py
├── requirements.txt
└── Dockerfile
```

## Build Backend Docker Image

From the project root:

```bash
docker build -t flask-backend:latest ./backend
```

Check the image:

```bash
docker images
```

---

# 3. Frontend Setup

The frontend is a Node.js application located in:

```text
frontend/
```

The frontend contains:

```text
frontend/
├── server.js
├── package.json
└── Dockerfile
```

## Build Frontend Docker Image

From the project root:

```bash
docker build -t flask-frontend:latest ./frontend
```

Check the image:

```bash
docker images
```

---

# 4. Start Kubernetes

If you are using Minikube:

```bash
minikube start
```

Check the Kubernetes cluster:

```bash
kubectl cluster-info
```

Check the available nodes:

```bash
kubectl get nodes
```

---

# 5. Make Docker Images Available to Minikube

If you are using Minikube, make sure the images are available inside the Minikube environment.

Run:

```bash
minikube image load flask-backend:latest
```

Then:

```bash
minikube image load flask-frontend:latest
```

Verify:

```bash
minikube image ls
```

---

# 6. Deploy the Backend

Apply the backend Deployment:

```bash
kubectl apply -f k8s/backend-deployment.yaml
```

Apply the backend Service:

```bash
kubectl apply -f k8s/backend-service.yaml
```

Check the backend:

```bash
kubectl get deployments
```

```bash
kubectl get pods
```

```bash
kubectl get services
```

---

# 7. Deploy the Frontend

Apply the frontend Deployment:

```bash
kubectl apply -f k8s/frontend-deployment.yaml
```

Apply the frontend Service:

```bash
kubectl apply -f k8s/frontend-service.yaml
```

Check all resources:

```bash
kubectl get all
```

---

# 8. Check Pod Status

Run:

```bash
kubectl get pods
```

You should see pods similar to:

```text
NAME                                READY   STATUS    RESTARTS   AGE
backend-deployment-xxxxx-xxxxx      1/1     Running   0          1m
frontend-deployment-xxxxx-xxxxx     1/1     Running   0          1m
```

The exact pod names will be different.

---

# 9. Check Services

Run:

```bash
kubectl get services
```

You should see both services:

```text
NAME               TYPE        CLUSTER-IP      PORT(S)
backend-service    ClusterIP   10.x.x.x        5000/TCP
frontend-service   NodePort    10.x.x.x        3000:xxxxx/TCP
```

The exact IP addresses and ports depend on your Kubernetes configuration.

---

# 10. Access the Frontend

If the frontend Service uses `NodePort`, use:

```bash
minikube service frontend-service
```

This will open the frontend application in your browser.

You can also get the URL with:

```bash
minikube service frontend-service --url
```

Then open the displayed URL in your browser.

---

# 11. Backend Service Communication

The frontend should communicate with the backend through the Kubernetes Service.

Inside the Kubernetes cluster, the backend can be accessed using its Service name:

```text
http://backend-service:<backend-port>
```

For example, if the backend runs on port `5000`:

```text
http://backend-service:5000
```

Kubernetes DNS allows the frontend Pod to resolve:

```text
backend-service
```

to the backend Service.

> Make sure the backend URL configured in `server.js` matches the actual Kubernetes backend Service name and port.

---

# 12. View Backend Logs

First find the backend Pod:

```bash
kubectl get pods
```

Then:

```bash
kubectl logs <backend-pod-name>
```

For example:

```bash
kubectl logs backend-deployment-xxxxx-xxxxx
```

To continuously watch the logs:

```bash
kubectl logs -f <backend-pod-name>
```

---

# 13. View Frontend Logs

Find the frontend Pod:

```bash
kubectl get pods
```

Then:

```bash
kubectl logs <frontend-pod-name>
```

To continuously watch the logs:

```bash
kubectl logs -f <frontend-pod-name>
```

---

# 14. Describe Kubernetes Resources

If a Pod is not starting correctly:

```bash
kubectl describe pod <pod-name>
```

For the backend Deployment:

```bash
kubectl describe deployment backend-deployment
```

For the frontend Deployment:

```bash
kubectl describe deployment frontend-deployment
```

For Services:

```bash
kubectl describe service backend-service
```

```bash
kubectl describe service frontend-service
```

---

# 15. Scaling the Application

Kubernetes allows you to run multiple replicas.

### Scale Backend

```bash
kubectl scale deployment backend-deployment --replicas=3
```

### Scale Frontend

```bash
kubectl scale deployment frontend-deployment --replicas=3
```

Check the Pods:

```bash
kubectl get pods
```

You should now see multiple backend and frontend Pods.

---

# 16. Update the Application

After modifying the backend code, rebuild the backend image:

```bash
docker build -t flask-backend:latest ./backend
```

Load the updated image into Minikube:

```bash
minikube image load flask-backend:latest
```

Restart the backend Deployment:

```bash
kubectl rollout restart deployment backend-deployment
```

Check the rollout:

```bash
kubectl rollout status deployment backend-deployment
```

For frontend changes:

```bash
docker build -t flask-frontend:latest ./frontend
```

```bash
minikube image load flask-frontend:latest
```

```bash
kubectl rollout restart deployment frontend-deployment
```

---

# 17. Check Deployment Status

Backend:

```bash
kubectl get deployment backend-deployment
```

Frontend:

```bash
kubectl get deployment frontend-deployment
```

Check all Pods:

```bash
kubectl get pods
```

Check all Services:

```bash
kubectl get services
```

Check everything:

```bash
kubectl get all
```

---

# 18. Kubernetes YAML Files

The Kubernetes configuration is located in:

```text
k8s/
```

### Backend Deployment

```text
k8s/backend-deployment.yaml
```

Responsible for:

* Creating backend Pods
* Managing replicas
* Running the Flask Docker container
* Maintaining the desired state

### Backend Service

```text
k8s/backend-service.yaml
```

Responsible for:

* Providing a stable network endpoint for the backend
* Allowing the frontend to communicate with the Flask API

### Frontend Deployment

```text
k8s/frontend-deployment.yaml
```

Responsible for:

* Creating frontend Pods
* Running the Node.js Docker container
* Managing frontend replicas

### Frontend Service

```text
k8s/frontend-service.yaml
```

Responsible for:

* Exposing the frontend application
* Allowing users to access the application

---

# 19. Deploy Everything at Once

You can deploy all Kubernetes resources from the `k8s` directory:

```bash
kubectl apply -f k8s/
```

Check the deployment:

```bash
kubectl get all
```

This is the easiest way to deploy the complete application.

---

# 20. Delete the Application

To remove all Kubernetes resources:

```bash
kubectl delete -f k8s/
```

Check:

```bash
kubectl get all
```

---

# 21. Stop Minikube

To stop the Kubernetes cluster:

```bash
minikube stop
```

To completely delete the Minikube cluster:

```bash
minikube delete
```

---

# 🛠️ Troubleshooting

## Pod shows `ImagePullBackOff`

Check:

```bash
kubectl describe pod <pod-name>
```

Make sure the Docker image exists:

```bash
docker images
```

If using Minikube, load the images:

```bash
minikube image load flask-backend:latest
minikube image load flask-frontend:latest
```

Also check that the image name in the Kubernetes Deployment exactly matches the image you built.

---

## Pod shows `CrashLoopBackOff`

Check the logs:

```bash
kubectl logs <pod-name>
```

For more information:

```bash
kubectl describe pod <pod-name>
```

Common causes include:

* Application error
* Incorrect port
* Missing dependency
* Incorrect environment variable
* Incorrect startup command

---

## Frontend Cannot Connect to Backend

Check that the backend Service is running:

```bash
kubectl get service backend-service
```

Check backend Pods:

```bash
kubectl get pods
```

From the frontend configuration, make sure the backend URL uses the Kubernetes Service name:

```text
http://backend-service:<port>
```

Do not use:

```text
localhost
```

because `localhost` inside the frontend container refers to the frontend container itself, not the backend container.

---

# 📌 Quick Deployment

For a fresh deployment, the basic commands are:

```bash
# Start Kubernetes
minikube start

# Build images
docker build -t flask-backend:latest ./backend
docker build -t flask-frontend:latest ./frontend

# Load images into Minikube
minikube image load flask-backend:latest
minikube image load flask-frontend:latest

# Deploy Kubernetes resources
kubectl apply -f k8s/

# Check resources
kubectl get all

# Open frontend
minikube service frontend-service
```

---

# 📊 Useful Commands

| Command                                        | Purpose                   |
| ---------------------------------------------- | ------------------------- |
| `kubectl get pods`                             | List Pods                 |
| `kubectl get deployments`                      | List Deployments          |
| `kubectl get services`                         | List Services             |
| `kubectl get all`                              | List Kubernetes resources |
| `kubectl logs <pod>`                           | View Pod logs             |
| `kubectl describe pod <pod>`                   | Debug a Pod               |
| `kubectl apply -f k8s/`                        | Deploy application        |
| `kubectl delete -f k8s/`                       | Delete application        |
| `kubectl rollout restart deployment <name>`    | Restart Deployment        |
| `kubectl scale deployment <name> --replicas=3` | Scale application         |
| `minikube service frontend-service`            | Open frontend             |
| `minikube stop`                                | Stop Minikube             |
| `minikube delete`                              | Delete Minikube cluster   |

---

# 👨‍💻 Project

**Project Name:** Flask + Node.js Kubernetes Application

**Backend:** Flask / Python

**Frontend:** Node.js

**Containerization:** Docker

**Orchestration:** Kubernetes

**Local Kubernetes Cluster:** Minikube
