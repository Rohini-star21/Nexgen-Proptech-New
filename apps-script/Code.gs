/**
 * NexGen Proptech - website forms -> email (Google Apps Script)
 *
 * Receives the Contact form and the Newsletter "Subscribe" box from the website
 * and emails a neat, branded message (with the company logo) to RECIPIENT.
 *
 * SETUP (details in EMAIL_SETUP.md):
 *   1. Paste this whole file into a new project at https://script.google.com
 *   2. Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone
 *   3. Copy the Web app URL into src/config.js of the website
 */

// ---------- SETTINGS (change only these) ----------
const RECIPIENT   = 'rohiniancha@gmail.com';       // who receives the emails
const SENDER_NAME = 'NexGen Proptech Website';     // name shown as the sender
const TIMEZONE    = 'Asia/Kolkata';                // time zone used in the emails
const BLUE = '#1f4e98', RED = '#b02028';           // logo colours

// The NexGen logo (PNG) stored inside the script, so the email needs no web hosting
const LOGO_BASE64 =
  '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' +
  '';

// ---------- ENTRY POINTS ----------
// The website sends a POST request here
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    if (data.website) return reply({ ok: true });          // hidden "honeypot" field filled = a bot; ignore quietly

    const type  = data.type === 'newsletter' ? 'newsletter' : 'contact';
    const email = oneLine(data.email, 200);
    if (!/^\S+@\S+\.\S+$/.test(email)) return reply({ ok: false, error: 'Invalid email' });

    let name = '', message = '';
    if (type === 'contact') {
      name    = oneLine(data.name, 100);
      message = String(data.message || '').trim().slice(0, 3000);
      if (!name || !message) return reply({ ok: false, error: 'Missing fields' });
    }

    // same person + same form only once per minute (stops double clicks and spam)
    const cache = CacheService.getScriptCache();
    const key = type + ':' + email.toLowerCase();
    if (cache.get(key)) return reply({ ok: true });
    cache.put(key, '1', 60);

    if (type === 'contact') sendContactEmail(name, email, message);
    else sendNewsletterEmail(email);

    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: 'Server error' });
  }
}

// Opening the Web app URL in a browser only shows this line (handy to check it is live)
function doGet() { return reply({ ok: true, message: 'NexGen form endpoint is running' }); }

// ---------- THE TWO EMAILS ----------
function sendContactEmail(name, email, message) {
  const body =
    row('Name', esc(name)) +
    row('Email', '<a href="mailto:' + esc(email) + '" style="color:' + BLUE + ';text-decoration:none;">' + esc(email) + '</a>') +
    row('Message', esc(message).replace(/\n/g, '<br>')) +
    row('Received', now());

  deliver({
    subject: 'New enquiry from ' + name + ' | NexGen Proptech',
    replyTo: email,
    plain: 'New contact enquiry\n\nName: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message + '\n\nReceived: ' + now(),
    html: layout('New Contact Enquiry', 'Someone filled in the Contact form on your website.', body)
  });
}

function sendNewsletterEmail(email) {
  const body =
    row('Subscriber email', '<a href="mailto:' + esc(email) + '" style="color:' + BLUE + ';text-decoration:none;">' + esc(email) + '</a>') +
    row('Form', 'Newsletter subscription (Home page)') +
    row('Received', now());

  deliver({
    subject: 'New newsletter subscriber | NexGen Proptech',
    replyTo: email,
    plain: 'New newsletter subscriber\n\nEmail: ' + email + '\nReceived: ' + now(),
    html: layout('New Newsletter Subscriber', 'Someone subscribed to your newsletter.', body)
  });
}

// ---------- EMAIL TEMPLATE (simple, table based so it works in Gmail, Outlook and phones) ----------
function layout(title, subtitle, bodyRows) {
  return '' +
  '<div style="background:#eef1f8;padding:28px 12px;font-family:Arial,Helvetica,sans-serif;">' +
  '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #dde3ef;">' +
    // logo header
    '<tr><td style="padding:22px 28px;border-top:4px solid ' + RED + ';"><img src="cid:logo" alt="NexGen Proptech" width="170" style="display:block;border:0;height:auto;"></td></tr>' +
    // blue title band
    '<tr><td style="background:' + BLUE + ';padding:20px 28px;">' +
      '<div style="color:#ffffff;font-size:22px;font-weight:bold;line-height:1.3;">' + title + '</div>' +
      '<div style="color:#cfe0ff;font-size:14px;margin-top:4px;">' + subtitle + '</div></td></tr>' +
    // details
    '<tr><td style="padding:10px 28px 26px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + bodyRows + '</table></td></tr>' +
    // footer
    '<tr><td style="background:#f6f8fc;padding:16px 28px;border-top:1px solid #dde3ef;color:#7a8296;font-size:12px;line-height:1.6;">' +
      'This email was sent automatically by the NexGen Proptech website.<br>&copy; ' + new Date().getFullYear() + ' NexGen Proptech. All Rights Reserved.</td></tr>' +
  '</table></div>';
}

function row(label, valueHtml) {
  return '<tr><td style="padding:14px 0;border-bottom:1px solid #e8ecf4;">' +
    '<div style="font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#7a8296;font-weight:bold;margin-bottom:4px;">' + label + '</div>' +
    '<div style="font-size:15px;color:#17131a;line-height:1.6;">' + valueHtml + '</div></td></tr>';
}

// ---------- HELPERS ----------
function deliver(m) {
  const logo = Utilities.newBlob(Utilities.base64Decode(LOGO_BASE64), 'image/png', 'logo.png');
  MailApp.sendEmail({
    to: RECIPIENT,
    subject: m.subject,
    body: m.plain,
    htmlBody: m.html,
    name: SENDER_NAME,
    replyTo: m.replyTo,
    inlineImages: { logo: logo }
  });
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function oneLine(s, max) { return String(s || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max); }
function now() { return Utilities.formatDate(new Date(), TIMEZONE, 'dd MMM yyyy, hh:mm a') + ' (' + TIMEZONE + ')'; }
function reply(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }

// ---------- TEST: select one of these in the editor and press Run ----------
function testContact() {
  sendContactEmail('Test Visitor', 'visitor@example.com', 'Hello NexGen team,\nI would like to know more about your pre-leased properties.\nThank you.');
}
function testNewsletter() { sendNewsletterEmail('subscriber@example.com'); }
