export function parseEmoji(text){
  return text.replace(":)", "😊").replace(":(", "😢").replace(":fire:", "🔥");
}