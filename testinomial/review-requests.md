# Review requests to send on WhatsApp

Only Sanath (SS Holdings) has sent a review so far. Send each client below their message.
When they reply, paste their reply **exactly as sent** into `src/lib/testimonials.ts`.
Their card on the home page then turns into a review card by itself.

If a client is happy for you to write it for them, send the suggested line and ask them
to reply "yes" or to change it. Only use it once they have approved it in writing.
If they leave a Google review, add `rating:` with the stars they actually gave.

---

## Sunidhi Choudhary (Sunidhi Live, Ranchi)

> Hi Sunidhi ji, hope the shows are going great! We'd love to put a short review from you
> on our website. Could you send 1-2 lines about how the booking site has worked for you?
>
> If it helps, something like: "Organisers now see our reels and band lineup before they
> call, and new shows go up the same day. Booking enquiries come straight to WhatsApp."
> Feel free to change it or write your own.

## Equity Classes (Ranchi)

> Hi sir, we'd love a short review from Equity Classes for our website. Could you send 1-2
> lines about the new site?
>
> For example: "Students and parents can see our CA/CS courses, faculty and toppers in one
> place, and admission enquiries now come straight to WhatsApp."
> Feel free to change it or write your own.

## Pooja Kamble (Portfolio)

> Hi Pooja, hope the job search is going well! Could you send 1-2 lines about your
> portfolio for our website?
>
> For example: "I can now send one link with my projects, React experience and CV instead
> of a PDF. It looks the way I wanted."
> Feel free to change it or write your own.

## Digishiksha (Raigarh)

> Namaste sir, hum apni website par Digishiksha ka ek chhota review lagana chahte hain.
> Kya aap 1-2 line bhej sakte hain ki website kaisi lagi?
>
> Jaise: "Ab students certificate online verify kar lete hain aur fees ki enquiry seedhe
> WhatsApp par aati hai."
> Aap ise badal sakte hain ya apne shabdon mein likh sakte hain.

---

### How to add a reply

```ts
{
  quote: "Paste their message here exactly",
  name: "Sunidhi Choudhary",
  role: "Singer, Sunidhi Live, Ranchi",
  project: "sunidhi-live",
  via: "WhatsApp",
},
```
