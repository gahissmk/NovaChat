const enc = new TextEncoder();
const dec = new TextDecoder();

export async function getKey(room){
  const base = await crypto.subtle.importKey("raw", enc.encode(room),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({
    name:"PBKDF2",
    salt:enc.encode("salt"),
    iterations:100000,
    hash:"SHA-256"
  }, base, {name:"AES-GCM", length:256}, false, ["encrypt","decrypt"]);
}

export async function encrypt(text, room){
  const key = await getKey(room);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({name:"AES-GCM", iv}, key, enc.encode(text));
  return {iv:[...iv], data:[...new Uint8Array(data)]};
}

export async function decrypt(payload, room){
  const key = await getKey(room);
  const data = await crypto.subtle.decrypt({name:"AES-GCM", iv:new Uint8Array(payload.iv)}, key, new Uint8Array(payload.data));
  return dec.decode(data);
}