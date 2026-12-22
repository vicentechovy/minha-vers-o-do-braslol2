const SEASON_FIRST_YEAR=2027,
SEASON_STAGES=[
  {id:"S1",kind:"split",name:"Split 1",start:[0,7]},
  {id:"FST",kind:"intl",name:"First Stand",start:[2,10]},
  {id:"MSI",kind:"intl",name:"MSI",start:[4,13]},
  {id:"S2",kind:"split",name:"Split 2",start:[5,1]},
  {id:"WORLDS",kind:"intl",name:"Worlds",start:[9,2]},
  {id:"DMC",kind:"intl",name:"Demacia Cup",start:[10,1]},
  {id:"CPB",kind:"intl",name:"Copa CBLOL",start:[10,20]},
  {id:"CPA",kind:"intl",name:"Copa Americas",start:[11,8]}
];
(function e(i){
  Object.values(i).forEach(t=>{
    t&&typeof t=="object"&&e(t)
  }),
  Object.freeze(i)
})(SEASON_STAGES);