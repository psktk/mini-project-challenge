# Team NOTE

## System NOTE

### ℹ️ System Overview

This system is a loan pre-qualification system that allows users to check their eligibility for a loan based on their financial information. It provides a user-friendly interface for submitting loan applications and receiving feedback on their eligibility status.

### 📦 System Components

- **Backend Service**: Implemented in Go, it provides REST APIs for the frontend service to interact with. It uses the Gin framework for handling HTTP requests.
- **Frontend Service**: Built with Next.js and React, it provides a user-friendly interface for submitting loan applications and receiving feedback on eligibility status. It communicates with the backend service to submit loan applications and retrieve eligibility status.
- **Database Service**: Uses PostgreSQL to store user data and loan application information. It is containerized using Docker and orchestrated using Kubernetes.
- **Docker**: Used for containerization of the services, allowing them to run in isolated environments.
- **Kubernetes**: Used for orchestration of the services in a local development environment using Colima. It manages the deployment, scaling, and operation of the containerized services.
- **End-to-End (E2E) Testing**: Implemented using Playwright, it ensures that the system works as expected from the user's perspective. It tests the entire flow of submitting a loan application and receiving feedback on eligibility status.
- **Load Testing**: Implemented using k6, it tests the system's performance under load. It simulates multiple users submitting loan applications simultaneously to ensure the system can handle high traffic.

### ▶️ How to Run the System?

#### 1. Make sure you have Colima installed.

If you don't have it, you can install it using Homebrew:

```bash
brew install colima
```

#### 2. Start Colima with Kubernetes:

Run the following command:

```bash
make colima-start
```

It will start Colima with Kubernetes with 4 CPU cores, 8 GB of memory, and 60 GB of disk space.

#### 3. Run the system

If you want to run locally, you can use the following command:

```bash
make start-local
```

If you want to run in Kubernetes, you can use the following command:

```bash
make start
```

It will build docker images for the backend service, frontend service, and database service, and then deploy them to Kubernetes in the following order:

- Database service
- Backend service
- Frontend service

However, if you **already have the images built**, you can skip the build step by running:

```bash
make k8s-deploy
```

It will delete the existing deployments and create new ones with the existing images.

### ⏹️ How to shutdown the system?

If you started the system locally, you can simply press `Ctrl+C` in the active terminal to stop the services. However, if you are in another terminal or pressing `Ctrl+C` doesn't work, you can use the following command:

```bash
make stop-local
```

It will **kill** the ports on which the backend and frontend services are running (backend: `30090`, frontend: `30080`).

If you started the system in Kubernetes, you can use the following command:

```bash
make k8s-clean
```

All the services will be deleted from Kubernetes in the following order:

- Frontend service
- Backend service
- Database service

### 🧪 How to test the system?

For end-to-end (E2E) testing, we are using [Playwright](https://playwright.dev/). Make sure you have setup the `e2e` folder as described in the `e2e/README.md` file. Then you can run the tests using the following command:

```bash
make e2e
```

Or you can run all tests including unit tests and E2E tests using the following command:

```bash
make test
```

For load testing, we are using [k6](https://k6.io/). There are a lot of options available, even you can create your own scripts. You can read more about it in the `Makefile`.

## Load Testing Results (Screenshots)

### 1. Smoke Test

<img src="./k6/screenshots/Screenshot 2568-07-24 at 03.23.35.png">

### 2. Load Test

<img src="./k6/screenshots/Screenshot 2568-07-24 at 03.34.08.png">

### 3. Stress Test

<img src="./k6/screenshots/Screenshot 2568-07-24 at 03.44.45.png">

### 4. Spike Test (max 900 VUs)

<img src="./k6/screenshots/Screenshot 2568-07-24 at 03.55.47.png">

### 5. Load Web Test

<img src="./k6/screenshots/Screenshot 2568-07-24 at 04.01.29.png">

### 6. Validation Test

<img src="./k6/screenshots/Screenshot 2568-07-24 at 04.02.16.png">

## AI Tools that I use

- GitHub Copilot (paid version)
- ChatGPT (free version)

## My Learning

## Issues and Obstacles Encountered

- Lack of experience with Next.js and integrating it with a backend service.
- Docker setup was challenging, especially for the PostgreSQL service.
- Tuning the system for performance and scalability was challenging. There are many configurations to consider, such as connection pooling, caching, and load balancing.

## Reflection

### Team Member 1: [Passakorn Tharnwanitchakarn]

#### Key Lessons Learned

- Developing a whole application from scratch is tough but AI-assisted development makes it become enjoyable since it helps to write code faster and more efficiently, reducing the cognitive load on developers, and allowing them to focus on higher-level design and architecture.
- Writing unit tests and integration tests is essential to ensure the functionality of the application and to catch bugs early in the development process. It may take time to write tests, but it pays off in the long run.
- Refactoring code is essential for scalability, maintainability, and readability.
- Using Docker for local development can simplify the setup process, but it requires understanding how to configure services correctly
- Kubernetes may be complex, but it is easy to use once you understand the basics. It provides powerful features for managing containerized applications.
- Tuning the system for performance and scalability is challenging but rewarding. It requires understanding the system's architecture, identifying bottlenecks, and applying best practices.
- AI tools like GitHub Copilot and ChatGPT can significantly enhance productivity by providing code suggestions, explanations, and debugging assistance.
- Learning new technologies and frameworks can be challenging, but it is essential for personal and professional growth. It requires patience, practice, and a willingness to experiment.
- To know what you don't know is the first step to learning. It is important to identify gaps in knowledge and seek resources to fill those gaps.

> 💡 **Insights**:
>
> I had a long, frustrating period in which I was stuck on spike testing the system with k6 with a maximum of 1000 VUs. It was also a period of trying to understand how to use k6. I was trying to find the cause of the issue with the help of AI, trying to find the cause, tried many different approaches but still couldn't find a solution. Later, I knew that the problem may be the local connection, but still can't solve it.
>
> After some time, when I felt frustrated enough, I decided to try to reduce the spike load to 500 VUs to see if it would help, and the system was able to handle it. I was so happy that I could finally test the system with a realistic load.
>
> After realizing this, I tried to increase the load gradually – 700 VUs, 800 VUs, and I found that the system could handle up to 900 VUs (and maybe even 999 VUs) without any issues. This experience taught me the importance of patience and perseverance in problem-solving. It also reinforced the idea that sometimes, taking a step back and simplifying the problem can lead to a solution.
>
> On the other hand, I also learned that I wasted a lot of time trying to find the cause of the issue, which is also insignificant, with the help of AI, which was not helpful in this case. I should have focused on simplifying the problem and finding a solution instead of trying to find the cause of the issue.
>
> This experience might be expensive, but it is a valuable lesson learned.

#### Strengths of Implementation

- Focused on writing clean, maintainable code.
- Write unit tests to ensure the functionality of the application.
- Write some integration tests to ensure the composed components work together as expected.
- Refactor code when it becomes difficult to read or maintain.
- Troubleshoot issues with the help of AI tools like GitHub Copilot and ChatGPT.

#### Areas for Future Improvement

- Integrate the system using Docker for easier testing and deployment.
- Kubernetes knowledge could be handy in the future. I should explore more about it.
- Improve using AI skills to identify problems and suggest solutions.
- Enhance monitoring and logging for better observability.
- Explore more advanced features of k6 for load testing, such as custom metrics and thresholds.
- Consider implementing a CI/CD pipeline for automated testing and deployment.
- Explore more about performance tuning and optimization techniques for the system.
- Explore more about security best practices for web applications, such as input validation, authentication, and authorization.
- Consider implementing a more robust error handling and logging mechanism to improve debugging and troubleshooting.

### Team Member 2: [Mongkolchai Boonraksatanakorn]

#### Key Lessons Learned

-
-
-

#### Strengths of Implementation

-
-
-

#### Areas for Future Improvement

-
-
-
