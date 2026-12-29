-- [destiny] Destiny Draw, d'après Tag Force. Avant sa pioche, une équipe en difficulté (moins de 4000 LP, l'adversaire a un
-- monstre et aucun des siens ne le dépasse) peut mettre une de ses Destiny Cards au sommet du Deck, une fois par duel.
local DESC=aux.Stringid(999999901,0)
local used={}
local marked={[0]={},[1]={}}
local duelists=1

function DestinySetup(n) duelists=n end
function DestinyCard(team,duelist,code)
  marked[team][duelist]=marked[team][duelist] or {}
  marked[team][duelist][code]=true
end

local turns={[0]=0,[1]=0}
-- En équipe, le moteur fait jouer les duellistes à tour de rôle : on suit lequel tient le Deck.
local function candidates(tp)
  local list=marked[tp][(turns[tp]-1)%duelists]
  if not list then return nil end
  local g=Duel.GetFieldGroup(tp,LOCATION_DECK,0):Filter(function(c) return list[c:GetOriginalCode()] end,nil)
  if #g==0 then return nil end
  return g
end
local function above(c,atk) return c:IsFaceup() and c:GetAttack()>atk end
local function predraw()
  local tp=Duel.GetTurnPlayer()
  if used[tp] or Duel.GetLP(tp)>=4000 then return end
  local opp=Duel.GetFieldGroup(tp,0,LOCATION_MZONE)
  if #opp==0 then return end
  local best=0
  for c in opp:Iter() do
    if c:IsFaceup() and c:GetAttack()>best then best=c:GetAttack() end
  end
  if Duel.IsExistingMatchingCard(above,tp,LOCATION_MZONE,0,1,nil,best) then return end
  local g=candidates(tp)
  if not g or not Duel.SelectYesNo(tp,DESC) then return end
  used[tp]=true
  local n,i=Duel.GetRandomNumber(1,#g),0
  for c in g:Iter() do
    i=i+1
    if i==n then Duel.MoveSequence(c,SEQ_DECKTOP) return end
  end
end

local function register(code,op)
  local e=Effect.GlobalEffect()
  e:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
  e:SetCode(code)
  e:SetOperation(op)
  Duel.RegisterEffect(e,0)
end
register(EVENT_PHASE_START+PHASE_DRAW,function() local tp=Duel.GetTurnPlayer() turns[tp]=turns[tp]+1 end)
register(EVENT_PREDRAW,predraw)
