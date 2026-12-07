// Bucket settings come from the environment, so no credential is committed with the code.
const AWS_REGION = process.env.AWS_REGION || 'eu-west-1';

module.exports = {
  AWS_REGION,
  bucket: process.env.MEDIA_BUCKET || 'portal-media',
  sessionSecret: process.env.SESSION_SECRET,
};
