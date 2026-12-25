// Pages for unfollow tools that shut down: /alternatives/<slug>. Also feeds the
// cards on /alternatives, the "Tools that no longer work" table in the best
// tools guide ([[closed-tools]]), the sitemap and llms.txt.
//
// Every fact needs a source that was opened, listed in `sources`. Text supports
// **bold** and [links](/path). Never reuse a sentence from one page on another.
import { COMPETITORS_CHECKED } from '@/lib/competitors';

export const closedTools = [
  {
    slug: 'tweepi',
    name: 'Tweepi',
    updated: '2026-12-25',
    closed: 'April 2023',
    reason: 'X’s new API prices',
    icon: 'users',
    title: 'Tweepi Alternative: What Happened and What Works Now',
    description: 'Tweepi closed in April 2023 because of X’s API prices. See what happened, which free tool now does each of its jobs, and when something else fits you better.',
    card: 'Closed in April 2023. What it did, and which free tool does each job now.',
    h1: ['Tweepi Alternative: What Happened and ', 'What Works Now'],
    lead: 'Tweepi closed in April 2023. For its best-known job, finding people who don’t follow you back and unfollowing them in bulk, UnfollowX Pro (ours) is a free replacement with no paid plan. It runs in Chrome or Edge on a computer, not on a phone. To find new people to follow, you need a different tool.',
    storyTitle: 'Why did Tweepi shut down?',
    story: [
      'Tweepi told its users in a post on its own blog, titled “Tweepi Bites the Dust”. It said that X’s new API prices made the business unworkable. The post gave 14 April 2023 as the deadline, and an update from that day says that more than 1,000 refunds had been processed.',
      `We don’t link that post, because Tweepi’s site did not open when we tried it in ${COMPETITORS_CHECKED}. Fedica, another tool for X, [also writes that Tweepi was discontinued because of X’s pricing changes](https://fedica.com/blog/tweepi-alternative-solutions-to-twitter-tools-in-2023/).`,
      'Tweepi was a website, so everything it did went through X’s API, and that became expensive. A browser extension works inside the X page you already have open and doesn’t buy API access. That removes this one reason to close. It doesn’t remove every risk: an extension still has to keep up when X changes its website.'
    ],
    jobsTitle: 'What you used Tweepi for, and what does it today',
    jobsIntro: 'The left column follows [an early review of Tweepi’s features](https://www.ilovefreesoftware.com/11/social/twitter-tools/tweepi-free-twitter-followers-management-tool.html).',
    jobs: [
      ['Unfollow everyone who doesn’t follow back', '[UnfollowX Pro](/twitter-non-followers-checker): one scan, then a paced run over the accounts you pick'],
      ['Find people who stopped tweeting', 'UnfollowX Pro: accounts quiet for 30, 90 or 180 days, or for a year'],
      ['Sort people by their numbers', 'UnfollowX Pro: filters for posts, followers, follow ratio and join date'],
      ['Follow the followers of another account', 'Not in UnfollowX Pro. [Circleboom](https://help.circleboom.com/twitter/faq/do-you-have-bulk-mass-auto-unfollow-and-follow-on-twitter) can list the followers of a public account'],
      ['Follow the members of a List', 'X itself: open the List, then follow people one at a time']
    ],
    stepsTitle: 'Move from Tweepi in three steps',
    steps: [
      { name: 'Install it on a computer', text: 'Add UnfollowX Pro to Chrome or Edge and open x.com. There is no login to create and nothing to import from Tweepi.' },
      { name: 'Build a fresh list', text: 'Press “Scan my following”. The scan only reads, and it usually takes about a minute.' },
      { name: 'Tick, protect, unfollow', text: 'Work through the list as you did in Tweepi’s table: filter, tick the accounts to remove, tap the shield on anyone you want to keep, and start the run.' }
    ],
    otherTitle: 'Pick another tool if…',
    other: [
      'You mostly used Tweepi to find new people by interest, name or place. Look at a web app with account search, such as Circleboom or Fedica.',
      'You only use X on a phone. UnfollowX Pro needs a computer.',
      'You need reports for clients. UnfollowX Pro has no reporting.'
    ],
    faqs: [
      { id: 'working', q: 'Is Tweepi still working?', a: [`No. Its own post gave 14 April 2023 as the deadline, and its site did not open when we tried it in ${COMPETITORS_CHECKED}.`] },
      { id: 'data', q: 'Can I get my old Tweepi lists back?', a: ['We know of no way to do that. You can rebuild them: X’s [data archive](https://help.x.com/en/managing-your-account/accessing-your-x-data) contains your following and follower lists, and a scan with UnfollowX Pro gives you a fresh list that you can save as a CSV file.'] },
      { id: 'access', q: 'Should I remove Tweepi’s access to my X account?', a: ['Yes, it is good housekeeping. Open X’s settings, look for connected apps under security and account access, and remove any tool you no longer use.'] },
      { id: 'same', q: 'Could UnfollowX Pro close for the same reason?', a: ['Not for the same reason, because it doesn’t pay for X’s API. Nobody can promise that a tool will last forever, though. Export your lists from time to time, whatever you use.'] }
    ],
    sources: ['Tweepi’s own blog post “Tweepi Bites the Dust” (April 2023)']
  },
  {
    slug: 'manageflitter',
    name: 'ManageFlitter',
    updated: '2026-12-25',
    closed: 'February 2022',
    reason: 'Twitter ended its API access, then offered no way back',
    icon: 'filter',
    title: 'ManageFlitter Alternative for X (Twitter) in 2026',
    description: 'ManageFlitter lost its Twitter access in 2019 and announced its end in February 2022. What happened, and which free tool filters and unfollows on X today.',
    card: 'Lost its Twitter access in 2019 and announced its end in 2022. What filters your list today.',
    h1: ['ManageFlitter Alternative for ', 'X (Twitter)'],
    lead: 'ManageFlitter is gone: its team announced a permanent shutdown in February 2022. If you used it to sort and trim the accounts you follow, UnfollowX Pro (ours) does that today, free and with no paid plan, in Chrome or Edge on a computer. It can’t search all of X for new accounts, which ManageFlitter also did.',
    storyTitle: 'What happened to ManageFlitter?',
    story: [
      'It ended in two steps, which the team describes in [its own update](https://manageflitter.com/blog/manageflitter-2021-update).',
      '**31 January 2019.** Twitter switched off ManageFlitter’s API access without warning. The email said that the app “facilitates bulk and aggressive follow behaviour, such as follow churn”. The service came back later, but only after the team had removed most of its core features.',
      '**February 2022.** After a meeting with Twitter’s API and policy teams brought no way forward, the team wrote that it would shut the service down for good. By its own count, ManageFlitter had helped over 4 million Twitter users.',
      'There is a lesson in Twitter’s email. Follow churn means following and unfollowing over and over to win followers, and [X’s automation rules](https://help.x.com/en/rules-and-policies/x-automation) still forbid it. Use any unfollow tool, ours included, to tidy your list and not to play that game.'
    ],
    jobsTitle: 'ManageFlitter’s main jobs and their replacements',
    jobsIntro: 'The jobs come from the team’s own description of the product.',
    jobs: [
      ['A list of who doesn’t follow you back', 'The Don’t follow back tab in [UnfollowX Pro](/mass-unfollow-twitter), based on X’s own “Follows you” flag'],
      ['Following or unfollowing from a list', 'UnfollowX Pro: select accounts, then run with random gaps, breaks and a daily limit'],
      ['Search, filter and sort your connections', 'UnfollowX Pro: name and bio search, plus filters for photo, posts, followers and activity'],
      ['Decluttering an old, large account', 'UnfollowX Pro: the Suggested tab ranks who to look at first and says why'],
      ['Finding good accounts to follow', 'X’s own search. UnfollowX Pro only works with people you already follow and your followers']
    ],
    stepsTitle: 'Pick up where ManageFlitter left off',
    steps: [
      { name: 'Add the extension', text: 'Install UnfollowX Pro in Chrome or Edge, then open x.com in the account you want to declutter.' },
      { name: 'Set your rules before you filter', text: 'After the first scan, switch on Keep rules for verified, private or large accounts, so that a filter can never catch them.' },
      { name: 'Declutter in batches', text: 'Choose one filter, such as accounts silent for a year, review the names and unfollow that group. Then move on to the next filter.' }
    ],
    otherTitle: 'When UnfollowX Pro is not the right replacement',
    other: [
      'You want to search X for new accounts by keyword or place.',
      'You also want post scheduling or analytics in the same tool. A web app such as [Circleboom](/alternatives/circleboom) covers that.',
      'You want to manage X from a tablet or phone.'
    ],
    faqs: [
      { id: 'when', q: 'Did ManageFlitter close in 2019 or in 2022?', a: ['Both dates matter. It lost its Twitter API access on 31 January 2019 and came back in a smaller form. The permanent shutdown was announced in a February 2022 update.'] },
      { id: 'team', q: 'Is UnfollowX Pro from the ManageFlitter team?', a: ['No. The two have no connection. UnfollowX Pro is made by Shahriar Ahmed and published by Unique Labs.'] },
      { id: 'rule', q: 'Does the rule that hit ManageFlitter apply to extensions too?', a: ['Yes. X’s rules are about what your account does, not which tool does it. Aggressive or bulk following and unfollowing can get an account limited, and no tool can rule that out. Slow, reviewed cleanups are the sensible way to use any of them.'] }
    ],
    sources: ['https://manageflitter.com/blog/manageflitter-2021-update']
  },
  {
    slug: 'crowdfire',
    name: 'Crowdfire',
    updated: '2026-12-25',
    closed: 'May 2025',
    reason: 'Rising costs and less demand for outside scheduling tools',
    icon: 'send',
    title: 'Crowdfire Alternative for Unfollowing on X (Twitter)',
    description: 'Crowdfire went offline on 15 May 2025. See why, what now does its Non Followers, Recent Unfollowers and whitelist jobs on X for free, and what to use for posts.',
    card: 'Offline since 15 May 2025. What replaces its Non Followers, unfollower and whitelist pages.',
    h1: ['Crowdfire Alternative for ', 'Unfollowing on X (Twitter)'],
    lead: 'Crowdfire went offline on 15 May 2025, so you need two replacements for its two halves. For the follower pages (Non Followers, Recent Unfollowers, whitelist), UnfollowX Pro (ours) does the job on X for free, with no paid plan, in Chrome or Edge on a computer. For scheduling posts, choose a social media scheduler. We don’t make one.',
    storyTitle: 'Why is Crowdfire gone?',
    story: [
      'Crowdfire [said goodbye on its blog on 5 May 2025](https://read.crowdfireapp.com/2025/05/05/crowdfire-is-saying-goodbye/), ten days before it went offline. It named two reasons after 15 years in business. Social networks now offer their own publishing and analytics tools, so fewer people need an outside one. And the cost of running the service, including its connections to other platforms, had grown too much.',
      'Many people knew it under an older name. Crowdfire [used to be called JustUnfollow](https://theamericangenius.com/crowdfire-app-aims-to-grow-your-twitter-and-instagram-accounts/), an app made for exactly this: seeing who doesn’t follow you back on Twitter and Instagram.'
    ],
    jobsTitle: 'Crowdfire’s pages, one by one',
    jobsIntro: 'The page names come from [a walkthrough of Crowdfire’s Twitter features](https://www.pageonepower.com/linkarati/managing-twitter-audience-with-crowdfire).',
    jobs: [
      ['Non Followers', 'The Don’t follow back tab in [UnfollowX Pro](/twitter-non-followers-checker)'],
      ['Recent Unfollowers', 'The Unfollowed you tab in our [X follower tracker](/x-follower-tracker), after your second check'],
      ['Fans (they follow you, you don’t follow them)', 'The You don’t follow back tab, where you can also follow them'],
      ['Whitelist', 'The whitelist, which no mode can override'],
      ['Copy Followers', 'No replacement in UnfollowX Pro'],
      ['Scheduling posts on several networks', 'A scheduler, such as [Circleboom’s publishing tool](https://circleboom.com/)'],
      ['Instagram followers', 'No replacement here. UnfollowX Pro only works on X']
    ],
    stepsTitle: 'Replace Crowdfire’s follower pages',
    steps: [
      { name: 'Start on a computer', text: 'Crowdfire had a phone app and UnfollowX Pro doesn’t. Install it in Chrome or Edge on a computer and sign in to x.com there.' },
      { name: 'Take your first followers snapshot today', text: 'Old Recent Unfollowers lists can’t be recovered. The first scan saves your starting point, and every later check shows who left after it.' },
      { name: 'Rebuild your whitelist', text: 'Paste the handles you always want to keep, or import them from a CSV or text file. Then unfollow the rest at a slow pace.' }
    ],
    otherTitle: 'Look elsewhere if you need…',
    other: [
      'One place to publish on several social networks.',
      'Tools for Instagram.',
      'An app on your phone. Circleboom, for example, has an iPhone app.'
    ],
    faqs: [
      { id: 'login', q: 'Can I still log in to Crowdfire?', a: ['Its own post says the service went offline on 15 May 2025 and that scheduled posts would only go out until that day.'] },
      { id: 'refund', q: 'What about my Crowdfire subscription?', a: ['Crowdfire wrote that it emailed subscribers about their recent payments and refunds. Its goodbye post also gives a contact address for questions. We can’t help with that, because we have no connection to Crowdfire.'] },
      { id: 'justunfollow', q: 'Is there a new JustUnfollow?', a: ['Not under that name. JustUnfollow became Crowdfire, and Crowdfire closed. For X, UnfollowX Pro covers the same core job. We don’t offer anything for Instagram.'] },
      { id: 'history', q: 'Can I see who unfollowed me while Crowdfire was closed?', a: ['No. A tracker can only compare lists it has saved, so changes from before your first check are lost. The guide on [who unfollowed you on X](/blog/how-to-find-out-who-unfollowed-you-on-x) explains why.'] }
    ],
    sources: ['https://read.crowdfireapp.com/2025/05/05/crowdfire-is-saying-goodbye/']
  }
];

export const closedToolSlugs = closedTools.map((t) => t.slug);
export const getClosedTool = (slug) => closedTools.find((t) => t.slug === slug) || null;
export const closedToolPath = (slug) => `/alternatives/${slug}`;
