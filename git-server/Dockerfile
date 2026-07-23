FROM alpine:3.20

RUN apk add --no-cache openssh git bash \
    && echo /usr/bin/git-shell >> /etc/shells \
    && adduser -D -s /usr/bin/git-shell git \
    && passwd -u git \
    && mkdir -p /home/git/.ssh /home/git/repos \
    && chown -R git:git /home/git \
    && chmod 700 /home/git/.ssh

COPY sshd_config /etc/ssh/sshd_config
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 22
ENTRYPOINT ["/entrypoint.sh"]
