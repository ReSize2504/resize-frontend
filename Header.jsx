import "./header.css";
import { FiSearch } from "react-icons/fi";
import { AiOutlineUser, AiOutlineHeart } from "react-icons/ai";
import { IoNotificationsOutline } from "react-icons/io5";

export default function Header() {
  return (
    <>
      <header className="header">

        {/* LOGO */}
        <div className="header-left">
          <h1 className="logo">ReSize</h1>
        </div>

        {/* SEARCH BAR */}
        <div className="search-bar">
          <FiSearch />
          <input placeholder="...חפש פריטים" />
        </div>

        {/* ICONS */}
        <div className="header-right">
          <AiOutlineUser className="icon" />
          <AiOutlineHeart className="icon" />
          <IoNotificationsOutline className="icon" />
          <button className="sell-btn">מכור פריט</button>
        </div>
      </header>

      {/* CATEGORIES BAR */}
      <nav className="categories">
        <span>נשים</span>
        <span>גברים</span>
        <span>מעצבים</span>
        <span>ילדים</span>
        <span>בית</span>
        <span>אלקטרוניקה</span>
        <span>פנאי</span>
        <span>ספרים ואוספים</span>
        <span>ספורט</span>
        <span>עוד</span>
      </nav>
    </>
  );
}
