# The Tasmota bridge as an image (ghcr.io/vwfox/ddsr-tasmota-bridge), built by build-image.sh for
# amd64 and arm64. dist/bridge.mjs is self-contained (esbuild bundle of bridge.ts with mqtt and
# the DDSR client, `node build.mjs`): the image needs Node and nothing else. Before, it ran in
# the Node-RED image only for its Node.
FROM docker.io/library/node:22-bookworm-slim
WORKDIR /app
COPY dist/bridge.mjs dist/consumer.mjs ./
ENV NODE_ENV=production PORT=8895
USER node
EXPOSE 8895
CMD ["node", "bridge.mjs"]
