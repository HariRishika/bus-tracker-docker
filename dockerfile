
FROM nginx:alpine

COPY index.html style.css script.js /usr/share/nginx/html/

RUN rm /etc/nginx/conf.d/default.conf

COPY default.conf.template /etc/nginx/templates/default.conf.template

EXPOSE 10000

CMD ["nginx", "-g", "daemon off;"]
