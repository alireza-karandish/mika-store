import Link from "next/link";
import CategoryMenu from "./CategoryMenu"; 
import Container from "./Container";
type NavItem = {
  id: string;
  title: string;
  href: string;
};

function Header() {
  const nav:NavItem[] = [
    {
      href: "/",
      title: "خانه",
      id: "1",
    },
    {
      href: "/product",
      title: "فروشگاه",
      id: "2",
    },
  ];
  return (
    <div dir="rtl">
    
    <header >
       <div className="flex items-center gap-4 p-4 shadow">
         
       <Link href="/" className="text-xl font-bold">گلستان</Link>
       <input type="search"  placeholder="جستجو کردن" aria-label="جستجو"
        className="flex-1 rounded-lg bg-gray-100 px-4 py-2"
       />
      
     
      <Link href="/cart" >سبد خرید</Link>
      <Link href="/login"> ورود | ثبت نام</Link>
      </div>
      <div className="flex items-center gap-4 px-4 pb-3 shadow">
        <span className="font-bold"><CategoryMenu /></span>
  <nav className="flex gap-4 py-2.5">
        {nav.map((item) => (
          <Link key={item.id} href={item.href}>
            {item.title}{" "}
          </Link>
        ))}
      </nav>
      
      </div>
      
    </header>
    </div>
  );
}

export default Header;
