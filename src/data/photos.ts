export type NaclPhoto = {
  id: string
  title: string
  category: 'Matches' | 'Teams' | 'Youth' | 'Training' | 'Championships' | 'Awards' | 'Community'
  image: string
  altText: string
  caption: string
}

export const photos: NaclPhoto[] = [
  { id: 'league-teams', title: 'NACL league teams', category: 'Teams', image: '/images/nacl/hero/league-teams.jpg', altText: 'Several NACL cricket teams gathered together on the field with a trophy', caption: 'Many teams, one league' },
  { id: 'league-group', title: 'League group photo', category: 'Community', image: '/images/nacl/community/league-group-photo.jpg', altText: 'NACL cricket team posing together at a community event', caption: 'Around the league' },
  { id: 'teams-through-years-photo', title: 'Teams through the years', category: 'Community', image: '/images/nacl/community/teams-through-years.jpg', altText: 'NACL teams featured in an official league retrospective', caption: 'League history, told through its teams' },
  { id: 'summer-league-photo', title: 'Summer league atmosphere', category: 'Community', image: '/images/nacl/community/summer-league.jpg', altText: 'NACL players on the field during summer league cricket', caption: 'Cricket across the summer season' },
  { id: 'white-jersey-squad', title: 'White jersey squad', category: 'Teams', image: '/images/nacl/teams/white-jersey-squad.jpg', altText: 'NACL players in white jerseys gathered on a cricket field', caption: 'Participating teams' },
  { id: 'multi-team-trophy', title: 'Teams and trophy', category: 'Championships', image: '/images/nacl/teams/multi-team-trophy-photo.jpg', altText: 'Two NACL cricket teams gathered with a championship trophy', caption: 'A league-wide celebration' },
  { id: 'super-giants', title: 'Super Giants', category: 'Teams', image: '/images/nacl/teams/super-giants.jpg', altText: 'Super Giants players gathered on the field', caption: 'NACL team spotlight' },
  { id: 'ghadeer-lions', title: 'Ghadeer Lions celebrate', category: 'Matches', image: '/images/nacl/matches/ghadeer-lions-celebration.jpg', altText: 'Ghadeer Lions players celebrating together on the cricket field', caption: 'Matchday moments' },
  { id: 'trophy-presentation', title: 'Championship trophy presentation', category: 'Championships', image: '/images/nacl/championships/trophy-presentation.jpg', altText: 'NACL players presenting a championship trophy in front of league banners', caption: 'Championship moments' },
  { id: 'league-trophy', title: 'NACL league trophy', category: 'Awards', image: '/images/nacl/awards/league-trophy-display.jpg', altText: 'NACL championship trophy displayed at a league event', caption: 'Honouring achievement' },
  { id: 'navy-red-squad', title: 'Navy and red squad', category: 'Teams', image: '/images/nacl/teams/navy-red-squad.jpg', altText: 'NACL team in navy and red jerseys posing together', caption: 'Team spirit' },
  { id: 'on-pitch-gathering', title: 'On-pitch gathering', category: 'Matches', image: '/images/nacl/matches/on-pitch-gathering.jpg', altText: 'NACL players gathering together during a cricket match', caption: 'Between overs' },
  { id: 'super-giants-celebration', title: 'Super Giants celebrate', category: 'Championships', image: '/images/nacl/championships/super-giants-celebration.jpg', altText: 'Super Giants players celebrating a team achievement', caption: 'A winning moment' },
  { id: 'nacl-festival', title: 'NACL Festival', category: 'Youth', image: '/images/nacl/youth/nacl-festival.jpg', altText: 'Official NACL festival announcement artwork', caption: 'A festival for cricket and community' },
  { id: 'tennis-ball-championship', title: 'Tennis Ball Cricket Championship', category: 'Youth', image: '/images/nacl/youth/tennis-ball-championship.jpg', altText: 'Official NACL tennis ball cricket championship artwork', caption: 'Youth and community cricket' },
  { id: 'training-growth', title: 'Youth training and growth', category: 'Youth', image: '/images/nacl/youth/training-growth.jpg', altText: 'NACL youth cricket training and development content', caption: 'Learning through the game' },
  { id: 'practice-reel', title: 'NACL practice session', category: 'Training', image: '/images/nacl/training/practice-reel.jpg', altText: 'Official NACL cricket practice reel artwork', caption: 'Practice and player development' },
]
