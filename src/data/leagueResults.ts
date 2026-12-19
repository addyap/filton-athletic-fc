/**
 * League-wide results — every game in the Marcliff Gloucestershire County
 * Football League (Division 1), not just Filton's, with goalscorers. Sourced
 * from FA Full-Time. Add the newest round at the top of the array.
 */

export type LeagueMatch = {
  home: string
  away: string
  homeScore: number
  awayScore: number
  homeScorers?: string
  awayScorers?: string
}

export type LeagueRound = {
  label: string
  /** ISO date of the round, for ordering. */
  iso: string
  matches: LeagueMatch[]
}

export const leagueResults2026_27: LeagueRound[] = [
  {
    label: 'Saturday 19 December',
    iso: '2026-12-19',
    matches: [
      {
        home: 'Filton Athletic',
        away: 'AFC Mangotsfield Rocks',
        homeScore: 1,
        awayScore: 0,
        homeScorers: 'D Quick',
      },
      {
        home: 'Broadwell Amateurs',
        away: 'Longlevens Reserves',
        homeScore: 3,
        awayScore: 0,
        homeScorers: 'D Brain, J Belfitt, J Creed',
      },
      {
        home: 'Chalford',
        away: 'Wick',
        homeScore: 3,
        awayScore: 0,
        homeScorers: 'A Maryon 2, J Lock',
      },
      {
        home: 'Ruardean Hill Rangers',
        away: 'Quedgeley Wanderers',
        homeScore: 0,
        awayScore: 2,
        awayScorers: 'F Jenner, T De Quincey Adams',
      },
      {
        home: 'Tewkesbury Town',
        away: 'Bishops Cleeve Development',
        homeScore: 2,
        awayScore: 2,
        homeScorers: 'J Spark, S Nicholls',
        awayScorers: 'N Payne, S Osinuga',
      },
      {
        home: 'Totterdown United',
        away: 'Frampton United',
        homeScore: 1,
        awayScore: 1,
        homeScorers: 'J Hemmings',
        awayScorers: 'U Salehbhai',
      },
    ],
  },
  {
    label: 'Tuesday 15 December',
    iso: '2026-12-15',
    matches: [
      {
        home: 'Longlevens Reserves',
        away: 'Quedgeley Wanderers',
        homeScore: 1,
        awayScore: 1,
        homeScorers: 'J Cornell',
        awayScorers: 'D Venn',
      },
    ],
  },
  {
    label: 'Saturday 12 December',
    iso: '2026-12-12',
    matches: [
      {
        home: 'Stoke Gifford SGS United',
        away: 'Broadwell Amateurs',
        homeScore: 0,
        awayScore: 2,
        awayScorers: 'J Creed 2 (1 pen)',
      },
      {
        home: 'Frampton United',
        away: 'Ruardean Hill Rangers',
        homeScore: 1,
        awayScore: 2,
        homeScorers: 'M Marquez',
        awayScorers: 'S Clark, O Mason',
      },
      {
        home: 'University of Bristol',
        away: 'Longlevens Reserves',
        homeScore: 3,
        awayScore: 1,
        homeScorers: 'T Moore, S Ahmadi, R Tsang',
        awayScorers: 'F Brown',
      },
    ],
  },
  {
    label: 'Tuesday 8 December',
    iso: '2026-12-08',
    matches: [
      {
        home: 'Bishops Cleeve Development',
        away: 'AFC Mangotsfield Rocks',
        homeScore: 3,
        awayScore: 2,
        homeScorers: 'H Davis, OG, S Osinuga',
      },
    ],
  },
  {
    label: 'Saturday 5 December',
    iso: '2026-12-05',
    matches: [
      {
        home: 'Broadwell Amateurs',
        away: 'Filton Athletic',
        homeScore: 3,
        awayScore: 2,
        homeScorers: 'J Belfitt, L Brain, D Brain',
        awayScorers: 'T Fry, T Merrett',
      },
      {
        home: 'Longlevens Reserves',
        away: 'Chalford',
        homeScore: 3,
        awayScore: 0,
        homeScorers: 'J Barnett, A Knight 2',
      },
      {
        home: 'Ruardean Hill Rangers',
        away: 'Frampton United',
        homeScore: 0,
        awayScore: 0,
      },
      {
        home: 'Tewkesbury Town',
        away: 'AFC Mangotsfield Rocks',
        homeScore: 2,
        awayScore: 1,
        homeScorers: 'N Hill, J Goodwin',
        awayScorers: "B O'Brien",
      },
      {
        home: 'University of Bristol',
        away: 'Bishops Cleeve Development',
        homeScore: 1,
        awayScore: 2,
        homeScorers: 'S Recordon',
        awayScorers: 'H Davis 2',
      },
      {
        home: 'Wick',
        away: 'Henbury & Rockleaze',
        homeScore: 1,
        awayScore: 0,
        homeScorers: 'E Clarke',
      },
    ],
  },
  {
    label: 'Saturday 28 November',
    iso: '2026-11-28',
    matches: [
      {
        home: 'Filton Athletic',
        away: 'Quedgeley Wanderers',
        homeScore: 0,
        awayScore: 0,
      },
      {
        home: 'AFC Mangotsfield Rocks',
        away: 'University of Bristol',
        homeScore: 4,
        awayScore: 1,
        homeScorers: "O Carr 3, B O'Brien",
        awayScorers: 'A Chhokar',
      },
      {
        home: 'Bishops Cleeve Development',
        away: 'Broadwell Amateurs',
        homeScore: 3,
        awayScore: 3,
        homeScorers: 'G Cuzner 2, I Parry',
        awayScorers: 'J Creed, L Brain, J Locke',
      },
      {
        home: 'Frampton United',
        away: 'Longlevens Reserves',
        homeScore: 1,
        awayScore: 2,
        homeScorers: 'M Marquez',
        awayScorers: 'J Cornell, T Boakes',
      },
    ],
  },
  {
    label: 'Saturday 21 November',
    iso: '2026-11-21',
    matches: [
      {
        home: 'Chalford',
        away: 'Filton Athletic',
        homeScore: 3,
        awayScore: 1,
        homeScorers: 'R Barney 2, A Maryon',
        awayScorers: 'C Hillyer',
      },
      {
        home: 'Broadwell Amateurs',
        away: 'AFC Mangotsfield Rocks',
        homeScore: 6,
        awayScore: 1,
        homeScorers: 'K Skidmore 2, J Creed 2, B Lear, E Dunscombe',
        awayScorers: 'T Ellisson-Sackett',
      },
      {
        home: 'Tewkesbury Town',
        away: 'University of Bristol',
        homeScore: 5,
        awayScore: 0,
        homeScorers: 'B Cronin, S Danter, J Groom, N Newland-Galloway, J Goodwin',
      },
    ],
  },
  {
    label: 'Saturday 7 November',
    iso: '2026-11-07',
    matches: [
      {
        home: 'Filton Athletic',
        away: 'Frampton United',
        homeScore: 6,
        awayScore: 1,
        homeScorers: 'T Merrett 3, F Venables 2, F Frazer',
      },
    ],
  },
  {
    label: 'Saturday 31 October',
    iso: '2026-10-31',
    matches: [
      {
        home: 'Filton Athletic',
        away: 'Henbury & Rockleaze',
        homeScore: 2,
        awayScore: 1,
        homeScorers: 'R Waugh, K Cooper',
        awayScorers: 'Own goal',
      },
      {
        home: 'Quedgeley Wanderers',
        away: 'University of Bristol',
        homeScore: 1,
        awayScore: 4,
        homeScorers: 'A Pledger',
        awayScorers: 'T Swift, S Tolosa, J Wintour, E Earnshaw',
      },
      {
        home: 'Broadwell Amateurs',
        away: 'Tewkesbury Town',
        homeScore: 1,
        awayScore: 3,
        homeScorers: 'J Creed',
        awayScorers: 'A Roder, B Cronin, L Llewelyn',
      },
      {
        home: 'Longlevens Reserves',
        away: 'Stoke Gifford SGS United',
        homeScore: 7,
        awayScore: 0,
        homeScorers: 'L Marsden-Green 2, J Beardsell, F Rankin 4',
      },
      {
        home: 'Ruardean Hill Rangers',
        away: 'Wick',
        homeScore: 4,
        awayScore: 1,
        homeScorers: 'L Brown 2, M Telling, A Stephens',
        awayScorers: 'B Rudge',
      },
      {
        home: 'Frampton United',
        away: 'Bishops Cleeve Development',
        homeScore: 1,
        awayScore: 1,
        homeScorers: 'J Rowsell',
        awayScorers: 'H Davis',
      },
      {
        home: 'Chalford',
        away: 'AFC Mangotsfield Rocks',
        homeScore: 2,
        awayScore: 2,
        homeScorers: 'R Harry, B Pring',
      },
    ],
  },
  {
    label: 'Matchday 4',
    iso: '2026-08-22',
    matches: [
      {
        home: 'Filton Athletic',
        away: 'Tewkesbury Town',
        homeScore: 1,
        awayScore: 1,
        homeScorers: 'Own goal',
        awayScorers: 'D Beasley',
      },
      {
        home: 'Stoke Gifford SGS United',
        away: 'Bishops Cleeve Development',
        homeScore: 1,
        awayScore: 2,
        homeScorers: 'O Cox',
        awayScorers: 'N Payne, H Davis',
      },
      {
        home: 'Quedgeley Wanderers',
        away: 'Totterdown United',
        homeScore: 5,
        awayScore: 0,
        homeScorers: 'T De Quincey Adams, J Chamberlain, D Venn, R Stokes, F Jenner',
      },
      {
        home: 'Henbury & Rockleaze',
        away: 'Frampton United',
        homeScore: 4,
        awayScore: 3,
        homeScorers: 'K Mannings, T Collins, N Jones, J Capon',
        awayScorers: 'S Shilton, K Marks, F Porter',
      },
      {
        home: 'Broadwell Amateurs',
        away: 'Wick',
        homeScore: 2,
        awayScore: 0,
        homeScorers: 'A Powell (2)',
      },
    ],
  },
  {
    label: 'Matchday 3',
    iso: '2026-08-15',
    matches: [
      {
        home: 'Bishops Cleeve Development',
        away: 'Filton Athletic',
        homeScore: 3,
        awayScore: 3,
        homeScorers: 'M New, H Davis, F Smith',
        awayScorers: 'K Cooper, S Hassan, K Thomas',
      },
      {
        home: 'Quedgeley Wanderers',
        away: 'Wick',
        homeScore: 4,
        awayScore: 0,
        homeScorers: 'R Spencer, R Stokes, J Chamberlain, T De Quincey Adams',
      },
      {
        home: 'Stoke Gifford SGS United',
        away: 'AFC Mangotsfield Rocks',
        homeScore: 1,
        awayScore: 1,
        homeScorers: 'T Dunnell-Luff',
        awayScorers: 'A Batt',
      },
      {
        home: 'Totterdown United',
        away: 'Chalford',
        homeScore: 2,
        awayScore: 2,
        homeScorers: 'L Sinclair (2)',
        awayScorers: 'J Keylock, R Barney',
      },
    ],
  },
  {
    label: 'Midweek — 12 Aug',
    iso: '2026-08-12',
    matches: [
      {
        home: 'Filton Athletic',
        away: 'Stoke Gifford SGS United',
        homeScore: 1,
        awayScore: 1,
        homeScorers: 'M Tovey',
        awayScorers: 'OG',
      },
    ],
  },
  {
    label: 'Matchday 2',
    iso: '2026-08-08',
    matches: [
      {
        home: 'AFC Mangotsfield Rocks',
        away: 'Filton Athletic',
        homeScore: 2,
        awayScore: 2,
        homeScorers: 'R Smith, T Waterman',
        awayScorers: 'T Anderson, Y Abdulrahman',
      },
      {
        home: 'Bishops Cleeve Development',
        away: 'Tewkesbury Town',
        homeScore: 0,
        awayScore: 1,
        awayScorers: 'J Goodwin',
      },
      {
        home: 'Frampton United',
        away: 'Totterdown United',
        homeScore: 2,
        awayScore: 1,
        homeScorers: 'F Porter, H Bain',
        awayScorers: 'T Carter',
      },
      {
        home: 'Longlevens Reserves',
        away: 'Broadwell Amateurs',
        homeScore: 0,
        awayScore: 2,
        awayScorers: 'B Fishwick (2)',
      },
      {
        home: 'Quedgeley Wanderers',
        away: 'Ruardean Hill Rangers',
        homeScore: 7,
        awayScore: 0,
        homeScorers: 'M Cornwall (3), F Jenner, H Reynolds, H Miles, R Stokes',
      },
      {
        home: 'Stoke Gifford SGS United',
        away: 'University of Bristol',
        homeScore: 3,
        awayScore: 2,
        homeScorers: 'J Smith, D Manley, H Cole',
        awayScorers: 'J Pool, F Deche',
      },
      {
        home: 'Wick',
        away: 'Chalford',
        homeScore: 0,
        awayScore: 0,
      },
    ],
  },
  {
    label: 'Matchday 1',
    iso: '2026-08-01',
    matches: [
      {
        home: 'AFC Mangotsfield Rocks',
        away: 'Bishops Cleeve Development',
        homeScore: 0,
        awayScore: 2,
        awayScorers: 'M New, H Davis',
      },
      {
        home: 'Filton Athletic',
        away: 'University of Bristol',
        homeScore: 1,
        awayScore: 2,
        homeScorers: 'C Hillyer',
        awayScorers: 'M Whilby, C Goon',
      },
      {
        home: 'Frampton United',
        away: 'Wick',
        homeScore: 1,
        awayScore: 1,
        homeScorers: 'K Bulley',
        awayScorers: 'E Clarke',
      },
      {
        home: 'Quedgeley Wanderers',
        away: 'Longlevens Reserves',
        homeScore: 2,
        awayScore: 2,
        homeScorers: 'H Miles, R Stokes',
        awayScorers: 'B Martin, F Rankin',
      },
      {
        home: 'Stoke Gifford SGS United',
        away: 'Chalford',
        homeScore: 0,
        awayScore: 0,
      },
      {
        home: 'Totterdown United',
        away: 'Henbury & Rockleaze',
        homeScore: 0,
        awayScore: 1,
        awayScorers: 'K Mannings',
      },
    ],
  },
]
