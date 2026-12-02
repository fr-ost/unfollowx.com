**Quick answer:** a Twitter mass unfollow script is a piece of JavaScript you paste into your browser’s developer console on x.com. It clicks Unfollow buttons for you, fast, but with no review step, no whitelist, no real pacing and no undo. An extension such as UnfollowX Pro does the same job with a review list, protection and a safe pace.

This guide explains what these scripts do, the risks that come with them, when a script is a reasonable choice, and how an extension differs. It contains no code to run, on purpose.

## What is a Twitter mass unfollow script?

People share short scripts on code-sharing sites, forums and blogs. The usual instructions are the same:

1. Open your Following page on x.com.
2. Open the browser’s developer tools and switch to the Console.
3. Paste the script and press Enter.

The script then looks for every “Following” button on the page, clicks it, confirms the dialog if X shows one, scrolls down to load more accounts and repeats until it runs out of buttons or you close the tab.

## What are the risks of a mass unfollow script?

- **No review step.** A script acts on whatever is on screen. Friends, clients and accounts you meant to keep go with the rest.
- **No whitelist.** Unless you edit the code yourself, there is no way to protect accounts.
- **No real pacing.** Many scripts use one fixed delay, or none at all. X’s [automation rules](https://help.x.com/en/rules-and-policies/x-automation) (checked December 2026) are against following or unfollowing in an aggressive, bulk or indiscriminate way, and clicking as fast as possible is exactly that pattern.
- **No history and no undo.** When the page reloads, there is no record of who was unfollowed, so a mistake is hard to fix.
- **They break when X changes its website.** Scripts depend on button labels and page structure. When X updates its web app, a script can stop working, or click something you didn’t intend.
- **Pasting code is a security risk.** Code you paste into the console runs with your signed-in X session, so a malicious script could act as you. That is why browsers warn people not to paste code they don’t understand into the console.

<!-- TODO(owner): link a primary source for the browser warning once it can be
     opened (Chrome DevTools self-XSS protection, developer.chrome.com/blog/self-xss).
     It could not be opened from this build environment (checked 2026-12-02). -->

## When is a script fine to use?

A script can be reasonable when all of these are true:

- You can read the code and understand every line of it.
- The list is small, or you really do want to unfollow everyone and have [backed up your following list](/blog/how-to-export-your-x-following-list-to-csv) first.
- The source is trustworthy and was updated recently.
- You run it once, watch it the whole time and stop it if anything looks wrong.

Even then, add a delay of several seconds between unfollows and work in short sessions. X’s limits apply to scripts exactly as they apply to apps: see [the Twitter (X) unfollow limit per day](/blog/x-twitter-unfollow-limit-per-day).

## How is an extension different?

An extension runs inside your browser like a script does, so it also works with the X session you are already signed in to. The difference is everything around the clicking:

| | Console script | Extension (UnfollowX Pro) |
| --- | --- | --- |
| Setup | Paste code into the console every time | Install once from the Chrome Web Store |
| Review before unfollowing | No, it acts on whatever is on screen | Yes: tabs, filters, search and selection |
| Protecting accounts | Only by editing the code | Whitelist and Keep rules, checked before every unfollow |
| Pacing | One fixed delay, or none | Random delays, breaks and a daily limit; rests or stops when X asks |
| Record and undo | None | History with dates, CSV export and Follow again |
| When X changes its website | Broken until someone fixes the script | Fixed through extension updates (see the [changelog](/changelog)) |
| Cost | Free | Free, with no paid tier |

An extension isn’t automatically safe either. Before you install any extension, check who publishes it, which permissions it asks for, whether it asks for your password, and when it was last updated. UnfollowX Pro never asks for your X password, and the [privacy policy](/privacy) lists every permission it uses and why.

[[cta]]

## The bottom line

Scripts are quick and free, but they unfollow blind and fast, which is risky for both your list and your account. If you want to unfollow more than a handful of accounts, use a tool that lets you review first, protects the accounts you value and paces itself. That is what [UnfollowX Pro’s mass unfollow tool](/mass-unfollow-twitter) is built for. If you are planning a full reset, read [how to unfollow everyone on Twitter (X) at once](/blog/how-to-unfollow-everyone-on-x), and to compare more options, see [the best X (Twitter) unfollow tools](/blog/best-free-x-unfollow-tools-what-to-look-for).
