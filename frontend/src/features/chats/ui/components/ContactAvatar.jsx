import { useState } from "react";
import DefaultProfileAvatar from "../../../dashboard/ui/components/DefaultProfileAvatar.jsx";

const ContactAvatar = ({ avatar, size = "size-11" }) => {
  const [imageFailed, setImageFailed] = useState(false);

  if (avatar && !imageFailed) {
    return (
      <img
        src={avatar}
        alt=""
        onError={() => setImageFailed(true)}
        className={`${size} shrink-0 rounded-full border border-[var(--border-color)] object-cover`}
      />
    );
  }

  return <DefaultProfileAvatar className={`${size} shrink-0`} />;
};

export default ContactAvatar;
