# Base image
FROM nginx:alpine-slim

# Copy application source files to Nginx default html directory
COPY . /usr/share/nginx/html/

# Expose port 80 for web access
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
