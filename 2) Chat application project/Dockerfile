# Use Node.js LTS
FROM node:20

# Create app directory
WORKDIR /usr/src/app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install --only=production

# Copy app source
COPY . .

# Expose port (Cloud Run will map automatically)
EXPOSE 8080

# Start the server
CMD ["npm", "start"]
