# Deployment Guide for QuickDesk

## Prerequisites

1. Node.js (version 14 or higher)
2. MongoDB database (local or cloud instance)
3. SMTP server for email notifications

## Local Deployment

### 1. Clone the Repository
```bash
git clone <repository-url>
cd quickdesk
```

### 2. Install Dependencies
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory with the following variables:

```env
NODE_ENV=production
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_here
EMAIL_HOST=your_smtp_host
EMAIL_PORT=your_smtp_port
EMAIL_USER=your_email_username
EMAIL_PASS=your_email_password
```

### 4. Initialize Database
```bash
# Initialize default categories
npm run init-categories
```

### 5. Build the Application
```bash
# Build the frontend
npm run build
```

### 6. Start the Server
```bash
# Start the production server
npm start
```

The application will be available at `http://localhost:5000`

## Deployment to Heroku

### 1. Create Heroku App
```bash
heroku create your-app-name
```

### 2. Set Environment Variables
```bash
heroku config:set NODE_ENV=production
heroku config:set MONGO_URI=your_mongodb_connection_string
heroku config:set JWT_SECRET=your_jwt_secret_here
heroku config:set EMAIL_HOST=your_smtp_host
heroku config:set EMAIL_PORT=your_smtp_port
heroku config:set EMAIL_USER=your_email_username
heroku config:set EMAIL_PASS=your_email_password
```

### 3. Deploy to Heroku
```bash
git push heroku main
```

## Deployment to DigitalOcean App Platform

### 1. Create a New App
1. Log in to your DigitalOcean account
2. Go to Apps section
3. Click "Create App"

### 2. Connect Repository
1. Choose your repository provider (GitHub, GitLab, etc.)
2. Select your QuickDesk repository

### 3. Configure App
1. Choose "Node.js" as the app type
2. Set the build command to: `npm run heroku-postbuild`
3. Set the run command to: `npm start`
4. Add environment variables in the "Environment Variables" section

### 4. Add Database
1. In the "Resources" section, add a MongoDB database
2. Update your `MONGO_URI` environment variable to use the provided connection string

### 5. Deploy
Click "Create Resources" to deploy your app

## Deployment to AWS Elastic Beanstalk

### 1. Prepare Application
1. Create a zip file of your application
2. Make sure to include the `client/build` directory

### 2. Create Elastic Beanstalk Application
1. Log in to AWS Console
2. Go to Elastic Beanstalk
3. Click "Create Application"
4. Choose "Node.js" platform

### 3. Upload Application
1. Upload your zip file
2. Configure environment variables in the "Configuration" section

### 4. Configure Database
1. Either use AWS DocumentDB or set up a MongoDB Atlas cluster
2. Update your `MONGO_URI` environment variable

## Docker Deployment

### 1. Build Docker Image
```bash
docker build -t quickdesk .
```

### 2. Run Container
```bash
docker run -p 5000:5000 \
  -e NODE_ENV=production \
  -e MONGO_URI=your_mongodb_connection_string \
  -e JWT_SECRET=your_jwt_secret_here \
  -e EMAIL_HOST=your_smtp_host \
  -e EMAIL_PORT=your_smtp_port \
  -e EMAIL_USER=your_email_username \
  -e EMAIL_PASS=your_email_password \
  quickdesk
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NODE_ENV` | Environment (development/production) | Yes |
| `PORT` | Server port | Yes |
| `MONGO_URI` | MongoDB connection string | Yes |
| `JWT_SECRET` | Secret for JWT token signing | Yes |
| `EMAIL_HOST` | SMTP server host | Yes |
| `EMAIL_PORT` | SMTP server port | Yes |
| `EMAIL_USER` | SMTP username | Yes |
| `EMAIL_PASS` | SMTP password | Yes |

## Troubleshooting

### Common Issues

1. **Application not starting**: Check that all environment variables are set correctly
2. **Database connection failed**: Verify your `MONGO_URI` connection string
3. **Email notifications not working**: Check SMTP configuration
4. **Frontend not loading**: Ensure the build process completed successfully

### Logs

Check application logs for errors:
- Heroku: `heroku logs --tail`
- DigitalOcean: View logs in the app dashboard
- AWS: Check CloudWatch logs
- Docker: `docker logs <container-id>`

## Scaling

For production deployments, consider:

1. **Load Balancing**: Use a load balancer for multiple instances
2. **Database**: Use a managed MongoDB service like MongoDB Atlas
3. **Caching**: Implement Redis for session caching
4. **Monitoring**: Set up monitoring with tools like New Relic or DataDog
5. **Backup**: Regular database backups
