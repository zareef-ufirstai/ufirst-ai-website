# Maya demo release checklist

The demo is served at /maya using public/maya.html. The microphone permission is limited to /maya and /maya.html; all other pages retain the existing restrictive permissions policy.

## Preview validation

- Confirm that the production build and type checks pass.
- Validate the demo route and the business-name query parameter on an isolated preview.
- Verify the microphone is blocked on other pages and that a visitor must grant permission to start a voice session.
- Check the voice provider's applicable plan, permitted commercial usage and remaining credits before inviting prospects.
- Test a short voice conversation, ending the call when the check is complete.

## Production verification

After the review and deployment, verify that the public company domain serves the same release as the production Worker. Verify the products page, the demo link and the consent-controlled analytics behaviour. Do not change existing DNS records without confirming the target hosting and preserving email-related records.
