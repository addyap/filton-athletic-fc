import type { TeamId } from './teams'
import fatsWorldCupFlag from '../assets/img/fats-world-cup-flag.png'
import councilMeetingPhoto from '../assets/img/council-meeting-ground-improvements.jpg'
import councilGroundPlansPhoto from '../assets/img/filton-council-ground-plans.jpg'
import macmillanGolfPhoto from '../assets/img/macmillan-golf-challenge.jpg'
import matchdayUniversityOfBristolPhoto from '../assets/img/matchday-university-of-bristol.jpg'
import thankYouSouthmeadPhoto from '../assets/img/thank-you-southmead-ben.jpg'
import matchdayAfcMangotsfieldRocksPhoto from '../assets/img/matchday-afc-mangotsfield-rocks.jpg'
import matchdayTewkesburyTownPhoto from '../assets/img/matchday-tewkesbury-town.jpg'
import matchdayStokeGiffordSgsPhoto from '../assets/img/matchday-stoke-gifford-sgs-united.webp'
import matchdayBishopsCleeveDevelopmentPhoto from '../assets/img/matchday-bishops-cleeve-development.webp'
import u8sPlayersWantedFlyer from '../assets/img/u8s-players-wanted.jpg'
import matchStokeGifford1 from '../assets/img/match-stoke-gifford-1.webp'
import matchStokeGifford2 from '../assets/img/match-stoke-gifford-2.webp'
import matchStokeGifford3 from '../assets/img/match-stoke-gifford-3.webp'
import matchStokeGifford4 from '../assets/img/match-stoke-gifford-4.webp'
import matchStokeGifford5 from '../assets/img/match-stoke-gifford-5.webp'
import quizcoFlyer from '../assets/img/quizco-fundraiser-2026.webp'

export type NewsImage = {
  src: string
  alt: string
  /** 'contain' shows the whole image without cropping (e.g. a poster/flyer). Default 'cover'. */
  fit?: 'cover' | 'contain'
}

export type NewsItem = {
  slug: string
  title: string
  /** ISO date (YYYY-MM-DD). */
  date: string
  /**
   * The team(s) the item belongs to. Use ['club'] for club-wide news that should
   * appear on the front page and on every team page. A single item can belong to
   * more than one team.
   */
  teams: TeamId[]
  excerpt: string
  /** Optional images. Two images render side by side inside the card. */
  images?: NewsImage[]
  /** Optional call-to-action link. */
  link?: { href: string; label: string; external?: boolean }
}

/**
 * Club and team news.
 *
 * To add news going forward: drop a new object at the top of this array, tag it
 * with the team(s) it belongs to, and it appears automatically — on the front
 * page (newest first, across all teams) and on each tagged team's page. No page
 * edits required.
 */
export const news: NewsItem[] = [
  {
    slug: 'happy-new-year-2027',
    title: 'Happy New Year from everyone at Filton Athletic FC!',
    date: '2027-01-01',
    teams: ['club'],
    excerpt:
      'Happy New Year from everyone at Filton Athletic FC! Thank you to our players, coaches, volunteers, sponsors and supporters for all your backing in 2026. Here’s to a big 2027 on and off the pitch. We’re straight back into it on Saturday 2 January: the First Team travel to Tewkesbury Town and the Reserves host Warmley Rangers at Elm Park, both 2pm kick-offs. Come and support the lads! #FATS #UTF',
    link: { href: '/#club-calendar', label: 'See the weekend fixtures' },
  },
  {
    slug: 'matchday-roundup-19-december',
    title: 'Saturday round-up: Dylan Quick strike sinks Mangotsfield Rocks at Elm Park',
    date: '2026-12-19',
    teams: ['first-team', 'as'],
    excerpt:
      'Three points before Christmas for the First Team, who beat AFC Mangotsfield Rocks 1-0 at Elm Park thanks to a D Quick goal. We stay 8th in Division 1 but are now on 18 points. The A’s trip to Hanham Abbotonians Reserves was postponed. Division Four has also struck the A’s results against Parson Street Old Boys Reserves and Severn Beach Wanderers Reserves from the table, so we now sit 6th. #FATS #UTF',
    link: { href: '/#club-calendar', label: 'See the latest results and tables' },
  },
  {
    slug: 'matchday-roundup-12-december',
    title: 'Saturday round-up: First Team win 2-1 at Wick to march on in the County Cup',
    date: '2026-12-12',
    teams: ['first-team', 'reserves', 'as'],
    excerpt:
      'The First Team are through in the County Cup after a 2-1 win away at Wick. The A’s kept a clean sheet away at Made For Ever Development, drawing 0-0 to sit 5th in Division Four. The Reserves were beaten 4-0 at Elm Park by Premier Division leaders Wessex Wanderers. #FATS #UTF',
    link: { href: '/#club-calendar', label: 'See the latest results and tables' },
  },
  {
    slug: 'matchday-roundup-5-december',
    title: 'Saturday round-up: Fry and Merrett on target but First Team edged 3-2 at Broadwell',
    date: '2026-12-05',
    teams: ['first-team', 'reserves'],
    excerpt:
      'The First Team went down 3-2 away at Broadwell Amateurs in front of 65 in the Forest of Dean, with T Fry and T Merrett on the scoresheet. We stay 8th in Division 1. The Reserves’ cup tie at home to Warmley Rangers was postponed. #FATS #UTF',
    link: { href: '/#club-calendar', label: 'See the latest results and tables' },
  },
  {
    slug: 'matchday-roundup-28-november',
    title: 'Saturday round-up: First Team shut out high-flying Quedgeley in Elm Park stalemate',
    date: '2026-11-28',
    teams: ['first-team', 'reserves', 'as'],
    excerpt:
      'A clean sheet for the First Team at Elm Park, holding third-placed Quedgeley Wanderers to a 0-0 draw to stay 8th in Division 1. The A’s were beaten 5-1 away at second-placed Stoke Gifford SGS United A. The Reserves’ trip to Mendip Broadwalk was postponed. #FATS #UTF',
    link: { href: '/#club-calendar', label: 'See the latest results and tables' },
  },
  {
    slug: 'matchday-roundup-21-november',
    title: 'Saturday round-up: Hillyer on target but First Team beaten at Chalford',
    date: '2026-11-21',
    teams: ['first-team', 'reserves', 'as'],
    excerpt:
      'A tough afternoon on the road for the First Team, beaten 3-1 at Chalford despite a Chris Hillyer goal, leaving Filton 8th in Division 1. The Reserves also came up short at Elm Park, losing 3-0 to Jamaica Bell. The A’s result away at Parsons Street Reserves is still to come through on Full-Time. #FATS #UTF',
    link: { href: '/#club-calendar', label: 'See the latest results and tables' },
  },
  {
    slug: 'matchday-roundup-14-november',
    title: 'Saturday round-up: Merrett hat-trick as First Team hit five at Warmley',
    date: '2026-11-14',
    teams: ['first-team', 'reserves', 'as'],
    excerpt:
      'Trey Merrett was at it again, firing a hat-trick as the First Team won 5-1 away at Warmley Rangers, with Tom Fry and Dylan Quick also on the scoresheet. The A’s made it a winning double, beating Cutters Friday Reserves 5-2 at BAWA thanks to a Shane Bulger brace plus goals from Ashley Brown, Harrison Bailey and Kris Henry. The Reserves went down 3-1 at Elm Park to league leaders Shaftesbury Crusade, Waleed Abdullah scoring. #FATS #UTF',
    link: { href: '/#club-calendar', label: 'See the latest results and tables' },
  },
  {
    slug: 'matchday-roundup-7-november',
    title: 'Saturday round-up: First Team hit six past Frampton',
    date: '2026-11-07',
    teams: ['first-team', 'reserves'],
    excerpt:
      'A big afternoon at Elm Park as the First Team put Frampton United to the sword, running out 6-1 winners through a Trey Merrett hat-trick, two from Fraser Venables and one from Freddie Fraser. It was a harder day for the Reserves, beaten 2-0 away at Warmley Rangers. The A’s trip was called off, their tie with Cutters Friday Reserves postponed. #FATS #UTF',
    link: { href: '/#club-calendar', label: 'See the latest results and tables' },
  },
  {
    slug: 'filton-quizco-fundraiser',
    title: 'Filton QuizCo: quiz & disco fundraiser — Saturday 28 November',
    date: '2026-11-06',
    teams: ['club'],
    excerpt:
      'Back the club at Filton QuizCo, our quiz and disco fundraising night. Saturday 28 November, 7pm until late at the Mile Straight Sports Club. It’s £10 per person including quiz entry, with teams of four drawn at random — and everyone is welcome: players, ex-players, partners and friends. Rounds on sport, music, general knowledge and more, then a disco to finish. Secure your place by paying £10 to Filton Athletic (sort code 52-10-05, account 99080958) with the reference QUIZCO. #FATS #UTF',
    images: [
      {
        src: quizcoFlyer,
        alt: 'Filton QuizCo quiz and disco fundraising night poster — Saturday 28 November, 7pm until late at the Mile Straight Sports Club. £10 entry per person including quiz entry, teams of four selected at random, all welcome.',
        fit: 'contain',
      },
    ],
  },
  {
    slug: 'matchday-roundup-31-october',
    title: 'Waugh and Cooper fire First Team past Henbury',
    date: '2026-10-31',
    teams: ['first-team', 'reserves', 'as'],
    excerpt:
      'The First Team beat Henbury & Rockleaze 2-1 at Elm Park on Saturday, with Waugh and Cooper on the mark, to move up to ninth in the County League. It was tougher on the road: the Reserves were edged out 2-1 at Avonmouth Reserves despite a Blundell goal, and the A’s lost 6-1 at St Vallier, with Keeble on target. #FATS #UTF',
    link: { href: '/#club-calendar', label: 'See the latest results and tables' },
  },
  {
    slug: 'matchday-roundup-24-october',
    title: 'A’s edged out 1-0 in the County Cup',
    date: '2026-10-24',
    teams: ['as'],
    excerpt:
      'The A’s bowed out of the GFA Primary Cup on Saturday, edged out 1-0 at home by Iron Acton A at BAWA in a tight tie. The First Team and Reserves were not in action. #FATS #UTF',
    link: { href: '/as-team', label: 'See the A’s Division Four table' },
  },
  {
    slug: 'matchday-roundup-17-october',
    title: 'Saturday round-up: Cup wins for the First Team and A’s',
    date: '2026-10-17',
    teams: ['first-team', 'reserves', 'as'],
    excerpt:
      'A good day in the cups. The First Team beat Shirehampton Reserves 3-1 at Elm Park to go through in the County Cup, with Venables, Frazer and Anderson on the mark, and the A’s won 5-2 away at Cosmos UK Saturday Reserves in the Len Bartlett Cup, with all seven goals coming before half-time. It was a tougher afternoon for the Reserves, who went out of the GFA Senior Amateur Cup after a 5-0 defeat at Cribbs Reserves. #FATS #UTF',
    link: { href: '/#club-calendar', label: 'See the latest results and tables' },
  },
  {
    slug: 'matchday-roundup-3-october',
    title: 'Saturday round-up: First Team win 2-1 at Wick',
    date: '2026-10-03',
    teams: ['first-team', 'reserves', 'as'],
    excerpt:
      'A good afternoon on the road for the First Team, who came away from Wick with a 2-1 win thanks to goals from Anderson and Merrett in front of 52. The Reserves shared six at Elm Park, drawing 3-3 with AFC Bohemia First through Matty Hoare, Fin Dorrington and Reece Evans. The A’s went down to a walkover at home to Severn Beach Wanderers Reserves. #FATS #UTF',
    link: { href: '/#club-calendar', label: 'See the latest results and tables' },
  },
  {
    slug: 'matchday-roundup-5-september',
    title: 'Saturday round-up: A’s open with an 8-0 win',
    date: '2026-09-05',
    teams: ['first-team', 'reserves', 'as'],
    excerpt:
      'A mixed Saturday across the club. The A’s made a flying start to their Bristol & Suburban Division Four campaign, thrashing Parson Street Old Boys Reserves 8-0 at BAWA to sit top of the table. The Reserves were edged 1-3 at home by Cosmos UK Saturday First in the Premier Division, with Reece Evans on the mark. The First Team’s cup run ended with a 7-0 defeat away at University of Bristol. #FATS #UTF',
    link: { href: '/as-team', label: 'See the A’s Division Four table' },
  },
  {
    slug: 'youth-section-updated-2026-27',
    title: 'Youth section updated for 2026/27',
    date: '2026-08-31',
    teams: ['youth'],
    excerpt:
      'Our Youth pages are fully up to date for the new season. Every age group from U9s to U13s now has its complete 2026/27 fixture list, all pulled together in a month-by-month calendar — and you can tap any match to jump straight to its full details in the season list below. We’ve also added the new team sponsors backing our young players; a big thank you to them all.',
    link: { href: '/youth', label: 'See the Youth section' },
  },
  {
    slug: 'as-bristol-boys-cancelled',
    title: "A’s friendly vs Bristol Boys FC cancelled",
    date: '2026-08-29',
    teams: ['as'],
    excerpt:
      'Saturday’s pre-season friendly at home to Bristol Boys FC was called off. The A’s now turn their attention to the opening game of their 2026/27 Bristol & Suburban Division Four campaign next week.',
    link: { href: '/as-team', label: "See the A's fixtures" },
  },
  {
    slug: 'preseason-finale-reserves-as',
    title: 'Reserves and A’s close out pre-season on Saturday',
    date: '2026-08-28',
    teams: ['reserves', 'as'],
    excerpt:
      'The final pre-season fixtures come tomorrow, Saturday 29 August. The Reserves head down to Bath to face Odd Down AFC Development (2pm, BA2 2PR), while the A’s take on Bristol Boys FC (2pm, Patchway High School, BS32 4AJ). Both sides look to round off a strong pre-season and carry that form into the opening league game next week. Come down and back the lads. #FATS #UTF',
    link: { href: '/reserves', label: 'See the fixtures' },
  },
  {
    slug: 'reserves-boco-cancelled',
    title: "Reserves' friendly vs Boco Res cancelled",
    date: '2026-08-22',
    teams: ['reserves'],
    excerpt:
      'Saturday’s pre-season friendly away at Boco Res was cancelled in the end. The Reserves are back in action next Saturday 29 August, away at Odd Down Development.',
    link: { href: '/reserves', label: 'See the Reserves fixtures' },
  },
  {
    slug: 'first-team-result-tewkesbury-town',
    title: 'Firsts held to a 1-1 draw by Tewkesbury Town',
    date: '2026-08-22',
    teams: ['first-team'],
    excerpt:
      'A share of the spoils at Elm Park as the First Team drew 1-1 with Tewkesbury Town in the Marcliff Gloucestershire County League, Filton’s goal coming from an own goal. Filton sit 9th after five games — four draws and a defeat from the opening day, unbeaten since. #FATS #UTF',
    link: { href: '/table', label: 'See the league table' },
  },
  {
    slug: 'as-team-stoke-gifford-cancelled',
    title: "Today's A's friendly vs Stoke Gifford A cancelled",
    date: '2026-08-22',
    teams: ['as'],
    excerpt:
      'Today’s pre-season friendly against Stoke Gifford A has been cancelled — the A’s pre-season programme is now complete. Next up: the league campaign kicks off on Saturday 5 September, at home to Parson Street Old Boys Reserves.',
    link: { href: '/as-team', label: "See the A's fixtures" },
  },
  {
    slug: 'as-team-matchday-stoke-gifford',
    title: "Matchday — Filton A face Stoke Gifford A in their final pre-season friendly",
    date: '2026-08-21',
    teams: ['as'],
    excerpt:
      'The A’s round off their pre-season programme tomorrow, Saturday 22 August, at home to Stoke Gifford A. 2pm kick-off at Patchway High School, BS32 4AJ. Come down and support the lads before the league campaign gets under way.',
    link: { href: '/as-team', label: "See the A's fixtures" },
  },
  {
    slug: 'matchday-tewkesbury-town',
    title: 'Matchday — Filton Athletic host Tewkesbury Town',
    date: '2026-08-21',
    teams: ['first-team'],
    excerpt:
      'The First Team are back at Elm Park this Saturday 22 August for the next round of the Marcliff Gloucestershire County League season. Kick-off 3pm at Elm Park, BS34 7PS. One club, one community, one family — come along and support the FATS.',
    images: [
      {
        src: matchdayTewkesburyTownPhoto,
        alt: 'Filton Athletic FC Matchday graphic — Filton Athletic vs Tewkesbury Town, this Saturday, Elm Park, BS34 7PS, kick-off 3pm.',
      },
    ],
    link: { href: '/#matchday', label: 'See matchday details' },
  },
  {
    slug: 'reserves-result-lawrence-weston',
    title: 'Reserves win 2-0 away at Lawrence Weston',
    date: '2026-08-15',
    teams: ['reserves'],
    excerpt:
      'The Reserves picked up a solid pre-season win on Saturday, beating Lawrence Weston 2-0 at Kingsweston Lane. Goals from Aaron Mills and Billy Reed. Next up for the Reserves is Boco Res away on Saturday 22 August.',
    link: { href: '/reserves', label: 'See the Reserves fixtures' },
  },
  {
    slug: 'reserves-southmead-cancelled',
    title: "Reserves' friendly vs Southmead cancelled",
    date: '2026-08-12',
    teams: ['reserves'],
    excerpt:
      'Wednesday’s pre-season friendly against Southmead was cancelled. The Reserves are back in action this Saturday 15 August, away at Lawrence Weston.',
    link: { href: '/reserves', label: 'See the Reserves fixtures' },
  },
  {
    slug: 'youth-u8s-players-wanted',
    title: 'Players wanted — join Filton Athletic U8s for 2026/27',
    date: '2026-08-15',
    teams: ['youth'],
    excerpt:
      'Filton Athletic Youth are looking for boys and girls to join our U8s for the 2026/27 season — players must be 7 on or before 31 August 2026 (born 1 September 2018 to 31 August 2019). Come and play football, make new friends and develop your skills in a positive, supportive environment.',
    images: [
      {
        src: u8sPlayersWantedFlyer,
        alt: 'Players wanted — join Filton Athletic U8s for the 2026/27 season, boys and girls welcome. Date of birth range: 1 September 2018 to 31 August 2019 (players must be 7 on or before 31 August 2026). Interested? Contact Coach Tristen on 07858 225172 or email filtonathleticfc@outlook.com.',
      },
    ],
    link: { href: '/youth', label: 'See Youth football' },
  },
  {
    slug: 'as-team-almondsbury-cancelled',
    title: "Today's A's friendly vs Almondsbury A cancelled",
    date: '2026-08-15',
    teams: ['as'],
    excerpt:
      'Today’s pre-season friendly against Almondsbury A has been cancelled. The A’s final warm-up game before the league season is now Stoke Gifford A, Saturday 22 August, 2pm at Patchway High School.',
    link: { href: '/as-team', label: "See the A's fixtures" },
  },
  {
    slug: 'matchday-bishops-cleeve-development',
    title: 'Away day — Filton Athletic travel to Bishops Cleeve Devs',
    date: '2026-08-14',
    teams: ['first-team'],
    excerpt:
      'The First Team are on the road this Saturday 15 August for matchday four of the Marcliff Gloucestershire County League season. Kick-off 3pm at Kayte Lane, Southam, GL52 3PD. Come along and support the FATS. #FATS #UTF',
    images: [
      {
        src: matchdayBishopsCleeveDevelopmentPhoto,
        alt: 'Filton Athletic FC Matchday graphic — Bishops Cleeve Devs vs Filton Athletic, Saturday 15 August 2026, Kayte Lane, Southam GL52 3PD, kick-off 3pm.',
      },
    ],
  },
  {
    slug: 'first-team-result-stoke-gifford-sgs-united',
    title: 'Derby Day draw — Filton Athletic 1-1 Stoke Gifford SGS United',
    date: '2026-08-12',
    teams: ['first-team'],
    excerpt:
      'A hard-fought 1-1 draw under the solar eclipse at Elm Park in front of 115 fans. Matt Tovey opened the scoring for Filton before an own goal levelled it for the visitors. Two draws and a defeat from the opening three games — the Firsts travel to Bishops Cleeve Development on Saturday 15 August, 3pm kick-off. #FATS #UTF',
    images: [
      { src: matchStokeGifford1, alt: 'Sunset over Elm Park during Filton Athletic vs Stoke Gifford SGS United, 12 August 2026.' },
      { src: matchStokeGifford2, alt: 'Filton Athletic goalkeeper watches play with a packed crowd behind the barrier at Elm Park.' },
      { src: matchStokeGifford3, alt: 'Derby day action near the dugouts — Stoke Gifford SGS United and Filton Athletic players in the thick of it.' },
      { src: matchStokeGifford4, alt: 'Match action in front of the clubhouse and goal at Elm Park, Filton Athletic vs Stoke Gifford SGS United.' },
      { src: matchStokeGifford5, alt: 'Filton Athletic players line up with the "Home of Filton" banner and crowd behind them at Elm Park.' },
    ],
    link: { href: '/programme/stoke-gifford-sgs-united-2026-08-12', label: 'Read the matchday programme' },
  },
  {
    slug: 'matchday-stoke-gifford-sgs-united',
    title: 'Derby Day — Filton Athletic vs Stoke Gifford SGS United',
    date: '2026-08-12',
    teams: ['first-team'],
    excerpt:
      'It\'s Derby Day at Elm Park! The First Team host local rivals Stoke Gifford SGS United in the Marcliff Gloucestershire County League this Wednesday 12 August, 6.30pm kick-off. Elm Park, BS34 7PS. One club. One community. One family. Come along and support the FATS. #FATS #UTF',
    images: [
      {
        src: matchdayStokeGiffordSgsPhoto,
        alt: 'Filton Athletic FC Matchday graphic — Derby Day, Filton Athletic vs Stoke Gifford SGS United, Wednesday 12 August 2026, Elm Park, BS34 7PS, kick-off 6.30pm.',
      },
    ],
    link: { href: '/programme/stoke-gifford-sgs-united-2026-08-12', label: 'Read the matchday programme' },
  },
  {
    slug: 'as-team-result-stoke-lane',
    title: "A's draw 2-2 with Stoke Lane Old Boys in second pre-season friendly",
    date: '2026-08-08',
    teams: ['as'],
    excerpt:
      'An entertaining 2-2 draw at Patchway High as the A’s wrapped up their second pre-season friendly against Stoke Lane Old Boys. Goals from Ollie Keeble and Tommy Johnston. Two more warm-up games to come before the league campaign kicks off: Almondsbury A (15 Aug) and Stoke Gifford A (22 Aug), both 2pm at Patchway High.',
    link: { href: '/as-team', label: "See the A's fixtures" },
  },
  {
    slug: 'first-team-result-afc-mangotsfield-rocks',
    title: 'First point on the board — 2-2 away at AFC Mangotsfield Rocks',
    date: '2026-08-08',
    teams: ['first-team'],
    excerpt:
      'A hard-fought 2-2 draw at Cossham Street gives the Firsts their first point of the 2026/27 Marcliff Gloucestershire County League season. Goals for Filton from Taylor Anderson and Yusuf Abdulrahman. Next up: Stoke Gifford SGS United at home on Wednesday 12 August, 6.30pm. #FATS #UTF',
    link: { href: '/first-team#table', label: 'See the league table' },
  },
  {
    slug: 'as-team-matchday-stoke-lane',
    title: "Matchday — Filton A face Stoke Lane in their second pre-season friendly",
    date: '2026-08-07',
    teams: ['as'],
    excerpt:
      'The A’s are back in action for their second pre-season friendly, at home to Stoke Lane Old Boys. Saturday 8 August, 2pm kick-off at Patchway High School, BS32 4AJ. Come down and support the lads. 🔵⚪️ #FATS #UTF',
    link: { href: '/as-team', label: "See the A's fixtures" },
  },
  {
    slug: 'thank-you-southmead-ben-fundraiser',
    title: 'A heartfelt thank you from Southmead FC — £1,170 raised for Ben and his family',
    date: '2026-08-06',
    teams: ['club'],
    excerpt:
      'Following our pre-season friendly against Southmead FC, Filton organised a collection for Ben and his family — raising an incredible £1,170 through cash and card donations on the day. Every penny was handed to Southmead FC in cash, safely banked, and added to Ben’s GoFundMe page. Southmead have sent us a heartfelt thank you in return, quoting a line that says it all: “Football has no colours.” Thank you to every player, volunteer and supporter who gave so generously — a real credit to this club. #FATS #UTF',
    images: [
      {
        src: thankYouSouthmeadPhoto,
        alt: 'Thank you to Filton Athletic FC from Southmead Football Club — £1,170 raised on behalf of Ben and his family. "Football has no colours."',
      },
    ],
    link: { href: '/first-team#pre-season', label: 'See the Southmead friendly' },
  },
  {
    slug: 'matchday-afc-mangotsfield-rocks',
    title: "Away day details — First Team travel to AFC Mangotsfield Rocks",
    date: '2026-08-06',
    teams: ['first-team'],
    excerpt:
      'The First Team are on the road this Saturday 8 August for the second game of the Marcliff Gloucestershire County League season. Gates 1pm, kick-off 3pm at Cossham Street, Mangotsfield, BS16 9EN. Food & drink available. Admission: Adults £3. Come and support the lads.',
    images: [
      {
        src: matchdayAfcMangotsfieldRocksPhoto,
        alt: 'Filton Athletic FC Matchday graphic — AFC Mangotsfield Rocks vs Filton Athletic, this Saturday, Cossham Street, Mangotsfield, BS16 9EN, kick-off 3pm.',
      },
    ],
    link: { href: '/#matchday', label: 'See matchday details' },
  },
  {
    slug: 'reserves-result-avonmouth',
    title: 'Reserves open pre-season with a 2-2 draw at Avonmouth',
    date: '2026-08-06',
    teams: ['reserves'],
    excerpt:
      'A really good first run out for the Reserves last night, and a chance to blow off the cobwebs. A very competitive game against a tough side — thanks for the fixture and for hosting us, Avonmouth Football Club. Goals for Filton from Harry Garrett and a debut goal for Reece Evans.',
    link: { href: '/reserves', label: 'See the Reserves' },
  },
  {
    slug: 'first-team-result-university-of-bristol',
    title: 'Opening day ends in disappointment for the Firsts',
    date: '2026-08-01',
    teams: ['first-team'],
    excerpt:
      'Narrowly beaten 2-1 by newcomers University of Bristol on the opening day of the 2026/27 Marcliff Gloucestershire County League season. Filton’s goal came from Chris Hillyer. #FATS #UTF',
    link: { href: '/programme/university-of-bristol', label: 'Read the matchday programme' },
  },
  {
    slug: 'as-team-result-hanham',
    title: 'Good first run out for Filton A side against a very good Hanham Athletic A team',
    date: '2026-08-01',
    teams: ['as'],
    excerpt:
      'The A’s went down 6-2 in their opening pre-season friendly against a strong Hanham Athletic A side at Patchway High — some vital minutes in the legs for the lads going forward, and thanks to Hanham for the fixture and all the best for their season.',
    link: { href: '/as-team', label: "See the A's" },
  },
  {
    slug: 'season-opener-university-of-bristol',
    title: 'Season opener this Saturday — Filton Athletic vs University of Bristol',
    date: '2026-07-31',
    teams: ['first-team'],
    excerpt:
      'It’s matchday. The First Team kicks off the 2026/27 Marcliff Gloucestershire County League campaign at home to University of Bristol, Saturday 1 August, 3pm at Elm Park (BBS Park North, BS34 7PS). Come along and support the FATS — one club, one community, one family.',
    images: [
      {
        src: matchdayUniversityOfBristolPhoto,
        alt: 'Filton Athletic FC Season Opener matchday graphic — Filton Athletic vs University of Bristol, Saturday 1 August, kick-off 3pm at Elm Park, BS34 7PS.',
      },
    ],
    link: { href: '/programme/university-of-bristol', label: 'Read the matchday programme' },
  },
  {
    slug: 'as-team-pre-season-fixtures',
    title: "A's pre-season fixtures confirmed",
    date: '2026-07-31',
    teams: ['as'],
    excerpt:
      'Four warm-up friendlies for the A’s ahead of their 2026/27 league campaign, all kicking off 2pm at Patchway High: Hanham A (1 Aug), Stoke Lane Old Boys (8 Aug), Almondsbury A (15 Aug) and Stoke Gifford A (22 Aug). League fixtures and squad to follow.',
    link: { href: '/as-team', label: "See the A's" },
  },
  {
    slug: 'pre-season-2026-wrap',
    title: 'Pre-season done — First Team ready for the opener',
    date: '2026-07-29',
    teams: ['first-team'],
    excerpt:
      'That’s pre-season wrapped up. Six friendlies gave the squad valuable minutes ahead of the 2026/27 campaign: a 3-2 win over Boco at St Bede’s School to get going, then tough tests against Shire (1-3 at Mangotsfield), Oldland (0-2 away) and Old Sodbury (2-3 at Elm Park), with the Avonmouth game called off. The lads signed off in style with an emphatic 7-2 win away at Southmead. Two wins, plenty of lessons and everyone raring to go — the competitive season kicks off on Saturday 1 August at home to University of Bristol. #FATS #UTF',
    link: { href: '/first-team#pre-season', label: 'See the pre-season results' },
  },
  {
    slug: 'fats-at-the-world-cup',
    title: 'Flying the flag at the World Cup',
    date: '2026-07-25',
    teams: ['first-team'],
    excerpt:
      'First Team Manager Kyle Thomas took the #FATS flag all the way to the World Cup — Filton Athletic flying proudly alongside the Three Lions on the game’s biggest stage. Full story and photos to come, so watch this space. #FATS #UTF',
    images: [
      {
        src: fatsWorldCupFlag,
        alt: 'The Filton Athletic #FATS supporters’ flag — a St George’s Cross with the England crest, the Filton Athletic FC crest and a “Lest We Forget” poppy — taken to the World Cup by First Team Manager Kyle Thomas.',
      },
    ],
  },
  {
    slug: 'ground-improvements-meeting',
    title: 'Thank you to local residents — ground improvements meeting',
    date: '2026-07-14',
    teams: ['club'],
    excerpt:
      'Thank you to everyone who came along to this week’s meeting with Filton Town Council about improving our ground. Since moving back to Elm Park in 2024, the Club and Council have worked in partnership on the pitch-wide barrier — and with the first team pushing up the leagues, any future promotion would mean facilities need to meet FA standards. Your feedback and ideas on the outline plans were greatly appreciated, and we’re proud to be working with the Council to support our club, our ground and our community.',
    images: [
      {
        src: councilMeetingPhoto,
        alt: 'Filton Athletic FC and Filton Town Council — thank you to local residents for coming along to the meeting about ground improvements.',
      },
      {
        src: councilGroundPlansPhoto,
        alt: 'Aerial view of BBS Park North, Elm Park, showing the outline plans for potential ground improvements.',
      },
    ],
  },
  {
    slug: 'macmillan-golf-2026',
    title: 'Macmillan Longest Day Golf Challenge — £1,750 raised',
    date: '2026-06-03',
    teams: ['club'],
    excerpt:
      'Congratulations to Oliver Keeble, Mark Woodrow and Matthew Price for completing the Macmillan Longest Day Golf Challenge on 3 June 2026, raising an amazing £1,750 so far for Macmillan Cancer Support.',
    images: [
      {
        src: macmillanGolfPhoto,
        alt: "Filton's Finest completed the Macmillan Longest Day Golf Challenge on 3rd June 2026, raising £1,750 so far for Macmillan Cancer Support.",
      },
    ],
    link: {
      href: 'https://longestdaygolf.macmillan.org.uk/Team/filtonsfinest',
      label: 'Donate to Filton’s Finest',
      external: true,
    },
  },
]

const byDateDesc = (a: NewsItem, b: NewsItem) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)

/** All news, newest first, optionally capped at `limit`. */
export function latestNews(limit?: number): NewsItem[] {
  const sorted = [...news].sort(byDateDesc)
  return limit ? sorted.slice(0, limit) : sorted
}

/**
 * News relevant to one team — the team's own items plus club-wide items — newest
 * first, optionally capped at `limit`.
 */
export function newsForTeam(teamId: TeamId, limit?: number): NewsItem[] {
  const items = news
    .filter((n) => n.teams.includes(teamId) || n.teams.includes('club'))
    .sort(byDateDesc)
  return limit ? items.slice(0, limit) : items
}

export function formatNewsDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
