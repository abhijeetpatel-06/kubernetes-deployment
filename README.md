mene ye simple way main aall commds likhi hain jo es project ko run karne ke liye chiye hain.

minikube start --driver=docker --cpus=2 --memory=4096

minikube status

cd backend
docker build -t flask-backend .

cd ../frontend
docker build -t express-frontend .

cd ..
kubectl apply -f k8s/

kubectl get pods

kubectl get svc

kubectl port-forward svc/frontend-service 3000:3000

kubectl port-forward svc/backend-service 5000:5000

kubectl logs <pod-name>

minikube stop

minikube delete
