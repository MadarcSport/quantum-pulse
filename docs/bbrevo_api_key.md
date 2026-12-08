# Understanding API keys and Brevo

## What is an API?

An API (Application Programming Interface) is a way for programs to communicate.
Instead of opening the Brevo website and sending an email manually, our application
can send a request to Brevo's API asking it to send an email.

An API request has a destination, an action, and often data. For example, an
email request contains the recipient, sender, subject, message, and attachment.
Brevo processes the request and returns a response indicating whether it
accepted it or encountered an error.

## What is an API key?

An API key is a secret credential issued by a service. Our application includes
the key in its request so Brevo can recognize and authorize the application to use
the account's API.

Think of it like a key to a service account: anyone who obtains it may be able
to use the permissions granted to that key. It is not a user's email address or
password, and it does not identify the person filling in the form.

API keys can be restricted or revoked by the provider. When possible, use a
separate key per application or environment and grant only the permissions needed.

## How the ebook form uses Brevo

The relevant files are [ebook-request-form.tsx](../app/ebook/ebook-request-form.tsx)
and [request-ebook.ts](../app/ebook/request-ebook.ts).

1. A visitor enters an email address and submits the form.
2. The browser sends the form data to a Next.js server action. The browser does
   **not** receive the Brevo API key.
3. The server validates the email address, reads the PDF, and reads
   `BREVO_API_KEY` from its environment.
4. The server sends an HTTPS request to Brevo's `smtp/email` API with the key
   in the `api-key` request header and the ebook as an attachment.
5. Brevo checks the request and, if accepted, processes the email. Acceptance
   does not guarantee delivery to the inbox; spam filtering and delivery failures
   can still occur.
6. If the visitor also opted in and the newsletter is configured, the server
   makes a separate Brevo request to send a confirmation email.

In short:

```text
Visitor -> ebook form -> Next.js server -> Brevo API -> email recipient
                           |
                           +-> reads BREVO_API_KEY privately
```

The sender configured in the code is `contact@quantum-sector.com`. Brevo's
sender and transactional email requirements must also be satisfied; an API key
alone does not guarantee that sending will work.

## Why use an environment variable?

In Vercel, `BREVO_API_KEY` is a server-side environment variable: configuration
provided to the running application without writing the secret directly into
the source code. The name is safe to share; the value is not.

Keeping the key on the server helps prevent visitors from seeing it in the
browser's JavaScript or network requests to the website. Do not put it in a
`NEXT_PUBLIC_` variable, source code, Git commits, screenshots, logs, or chat.
Use HTTPS so requests to Brevo are encrypted in transit.

Vercel environment variables are configured per environment, such as Production
or Preview. After adding or changing one, redeploy so the deployment uses the
updated value. Never write the actual key in this guide.

## What security does the key provide?

The key lets Brevo authenticate the calling application and apply the key's
available permissions. A secret kept on the server is safer than exposing it in
the browser, where anyone could copy it.

However, a key is **not** complete security:

- If someone steals it, they may be able to use the Brevo account's permitted
  API features. Revoke a leaked key, create a replacement, update Vercel, and
  redeploy. Check Brevo activity for unexpected use.
- Hiding the key does not prevent someone from repeatedly submitting a public
  form. Rate limiting and abuse protection are separate measures to consider.
- It does not replace sender verification, HTTPS, careful access control, or
  monitoring.

## Why did Brevo block Vercel?

Brevo can restrict API calls by **source IP address**. This is an extra security
layer: a valid API key can still be rejected if the request comes from an
unauthorized IP.

Vercel's default outgoing IP addresses can change, so authorizing a single
observed IP is not a reliable long-term fix. Vercel offers paid static outgoing
IPs that can be added to Brevo's authorized list.

For now, blocking unauthorized IPs for API keys was deactivated in Brevo. The
API key is still required, but the IP-address protection is removed for API
keys on the account. This is a security tradeoff, not a change to the form code.
Keep the key secret and revisit IP restrictions when an appropriate solution is
available.

## Useful references

- [Brevo: API authentication](https://developers.brevo.com/docs/how-it-works)
- [Brevo: authorize and block IP addresses](https://help.brevo.com/hc/en-us/articles/5740111683858-Authorize-and-block-IP-addresses-for-API-and-SMTP-security)
- [Vercel: static outgoing IPs](https://vercel.com/docs/networking/static-ips)
