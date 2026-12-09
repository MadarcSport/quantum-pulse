# Newsletter configuration

The ebook form already supports an optional newsletter checkbox. It stays
hidden until the newsletter configuration is complete.

## 1. Create a contact list in Brevo

In Brevo, create a contact list for newsletter subscribers. Note the list's
numeric ID; the application needs it to tell Brevo which list to use.

## 2. Create a confirmation email template

Create a double opt-in confirmation email template in Brevo and note its
numeric template ID. The email should explain that the recipient needs to
confirm their newsletter subscription.

Set the confirmation button's link to:

```text
{{ params.DOIurl }}
```

Brevo uses this link to confirm the subscription and redirect the visitor back
to the website. See [Brevo's double opt-in API documentation](https://developers.brevo.com/reference/create-doi-contact).

## 3. Configure Vercel

In your Vercel project, open **Settings > Environment Variables** and add:

```text
BREVO_NEWSLETTER_LIST_ID=your_list_id
BREVO_NEWSLETTER_DOI_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_SITE_URL=https://your-real-domain.com
```

Replace the example IDs with the numeric IDs from Brevo and the example URL
with your actual website URL. Add the values to the Vercel environment you
want to use, such as Production. The existing `BREVO_API_KEY` is also required;
do not include its value in this file or share it.

Redeploy after setting or changing the variables. If any of the three
newsletter values is missing or invalid, the checkbox remains hidden.

## 4. Test the form

1. Open the deployed ebook page and check that the newsletter checkbox appears
   unchecked.
2. Submit the form without ticking it. The ebook should be sent without a
   newsletter confirmation.
3. Submit the form with the checkbox ticked. You should receive the ebook and
   a separate newsletter confirmation email.
4. Click the confirmation link and check the contact list in Brevo. The link
   redirects to `/ebook` on the configured website.

If the ebook is sent but the confirmation fails, the form displays a separate
message and the server logs `Newsletter confirmation failed` in Vercel.

## How it works

The checkbox is implemented in [ebook-request-form.tsx](../app/ebook/ebook-request-form.tsx).
The configuration is checked in [ebook-request-config.ts](../app/ebook/ebook-request-config.ts).
When the visitor opts in, [request-ebook.ts](../app/ebook/request-ebook.ts) asks
Brevo to send a confirmation email after sending the ebook. This is called
**double opt-in**: ticking the box starts the request, and clicking the email
link confirms the subscription.
