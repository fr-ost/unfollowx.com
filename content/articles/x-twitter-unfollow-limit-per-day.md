**Quick answer:** X doesn’t publish a daily unfollow limit. Its help center gives a number for following only: a technical limit of 400 follows per day, plus ratio-based limits once you follow 5,000 accounts (checked December 2026). Fast, bulk unfollowing can still get an account limited, so pace it. UnfollowX Pro defaults to 400 actions per rolling 24 hours.

<!-- Sources: X help center facts verified by the site owner on 2026-12-02 (SEO/GEO
     brief, section 5). This build environment could not open help.x.com to
     re-check them. TODO(owner): re-check both help.x.com pages below each quarter
     and update the "checked" month if anything changed. -->

This guide explains what X actually publishes, what a limit looks like, what to do if you hit one, and how to pace a big cleanup so it doesn’t trip one in the first place.

## What does X say about follow and unfollow limits?

X’s help center page [About following on X](https://help.x.com/en/using-x/x-follow-limit) describes two limits:

- **A technical limit of 400 follows per day** for every account.
- **Extra limits once you follow 5,000 accounts.** These depend on the ratio between your followers and the accounts you follow. New to that ratio? Read [X following vs followers, explained](/blog/x-following-vs-followers-explained).

The page gives no separate number for unfollowing. X’s [automation rules](https://help.x.com/en/rules-and-policies/x-automation) cover the rest: following or unfollowing accounts in an aggressive, bulk or indiscriminate way is against its rules, whichever app or tool does it.

> [!NOTE] Both X pages were checked in December 2026. X updates its help center from time to time, so open the links for the current wording before you rely on a number.

## So how many people can I unfollow a day on Twitter (X)?

There is no official number, so think about pace rather than a target:

- Spread a large cleanup over several days instead of one sitting.
- Leave several seconds between unfollows and take regular breaks.
- Stop as soon as X shows a warning, and don’t retry straight away.

You will find numbers quoted online, such as “1,000 a day”. Those are people’s experiences or a tool’s default, not limits X publishes. X doesn’t explain how it judges activity, so a pace that works for one account may not work for another.

## What does it look like when X limits you?

When an account hits a limit, actions stop working for a while. X may show an error when you try to unfollow, tell the app or extension to slow down, or ask you to verify your account before you can continue. In more serious cases X can restrict an account for longer.

UnfollowX Pro reacts to these signals on its own: if X asks it to slow down, the run rests; if X asks you to verify your account, the run stops and waits for you.

## What should you do if X limits your account?

1. **Stop the run.** In UnfollowX Pro, press Pause or Stop, or use the emergency stop, Alt + Shift + S.
2. **Complete any check X asks for** on x.com before doing anything else.
3. **Wait** before you try again. A day is a sensible gap; X doesn’t publish one.
4. **Resume more slowly**, with the Safe preset and a lower daily limit.
5. **Don’t try to get around a limit** with new accounts or other tools. That is exactly the behavior X’s rules target.

## UnfollowX Pro’s speed presets

These are the presets in the extension’s Settings, with Balanced as the default:

[[presets]]

You can also set your own numbers: the delay range between actions, how often to take a break and for how long, and a daily limit from 0 to 5,000 (0 switches the daily limit off). For a first large cleanup, Safe or Balanced is the better starting point.

## How does a rolling daily limit work?

UnfollowX Pro’s daily limit counts every action it made in the **last 24 hours** (follows, unfollows, mutes, unmutes and removed followers), not since midnight. When the count reaches your limit, the run pauses and then continues by itself as older actions drop out of the 24-hour window. Follow backs and follow agains count toward the same limit as unfollows.

Here is what that means for a real cleanup at the Balanced default:

| Accounts to unfollow | Days at 400 per 24 hours | Running time per full day |
| --- | --- | --- |
| 400 | 1 | about 2 hours 15 minutes |
| 1,000 | 3 | about 2 hours 15 minutes |
| 2,000 | 5 | about 2 hours 15 minutes |

The running time is an estimate: 400 actions at an average of 14 seconds each (Balanced waits 8 to 20 seconds), plus a 6-minute break after every 50 actions. Runs happen in the background, so you can keep using Chrome.

[[cta]]

## Do X’s limits apply to every tool?

Yes. Whatever you use, whether that’s X’s own website, an app, an extension or a script, the unfollows happen on your account, so X’s limits and rules apply in the same way. No tool can guarantee that X will never limit an account. A good tool helps you stay measured and stops when X asks it to.

For the full process, read [how to mass unfollow on Twitter (X) safely](/blog/how-to-mass-unfollow-accounts-on-x), see how pacing works in [UnfollowX Pro’s mass unfollow tool](/mass-unfollow-twitter), or compare [a mass unfollow script with an extension](/blog/twitter-mass-unfollow-script-vs-extension).

## Sources

- [About following on X](https://help.x.com/en/using-x/x-follow-limit), X Help Center (checked December 2026).
- [Automation rules](https://help.x.com/en/rules-and-policies/x-automation), X Help Center (checked December 2026).
- Presets, the daily limit range and pacing behavior: UnfollowX Pro version 7.4.2 settings. Every release is listed in the [changelog](/changelog).
