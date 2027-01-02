import { adsatHome } from "@/lib/andsat/site";
import type { Profile } from "@/lib/auth";

/** On the sign-in and sign-up pages, for someone who came to use another account: who is signed in now, and the way back. */
export default function StillIn({ profile }: { profile: Profile }) {
  return <p className="mb-5 rounded-2xl bg-butter-100 p-4 text-sm leading-6">Máy này đang đăng nhập <b>{profile.full_name}</b>. Khi bạn đăng nhập tài khoản khác, tài khoản này sẽ được thay. <a href={adsatHome(profile)} className="font-bold text-brand-700 underline">Giữ nguyên và quay lại</a></p>;
}
