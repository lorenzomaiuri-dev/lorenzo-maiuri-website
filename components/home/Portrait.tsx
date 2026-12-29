import Image from "next/image";
import { profile } from "@/lib/data/profile";

/** The portrait in `profile.meta.photo`, or the LM monogram until there is one. */
export default function Portrait() {
  if (!profile.meta.photo) {
    return (
      <div className="mx-auto mt-14 grid size-60 place-items-center rounded-full bg-surface text-accent sm:size-72">
        <svg viewBox="9 16 48 32" className="w-1/2" aria-hidden="true">
          <path
            fill="currentColor"
            d="M9 16h8v24.5h12V48H9zM33 48V16h7.4L45 29.5 49.6 16H57v32h-7V31.5L46.7 41h-3.4L40 31.5V48z"
          />
        </svg>
      </div>
    );
  }
  return (
    <Image
      src={profile.meta.photo}
      alt="Lorenzo Maiuri"
      width={720}
      height={720}
      className="mx-auto mt-14 size-60 rounded-full object-cover sm:size-72"
      priority
    />
  );
}
