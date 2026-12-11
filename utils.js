// escape-from-tarkov-notes — state dump (m92b-0cd703)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[m92b-0cd703]", list.join(", ")));
// 4858-71fb
