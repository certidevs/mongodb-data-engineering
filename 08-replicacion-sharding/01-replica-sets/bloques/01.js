const s = rs.status()
({ set: s.set, term: s.term, majorityVoteCount: s.majorityVoteCount })
s.members.map(({ name, stateStr, health, syncSourceHost }) =>
  ({ name, stateStr, health, syncSourceHost }))
