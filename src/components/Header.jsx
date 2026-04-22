// import { header } from "express/lib/request";

export default function Header() {
    return(
        <header className="bg-black border-b shadow-sm">
              <div className="mx-auto max-w-5xl p-4 flex justfy-between ">
                <h1 className="text-xl font-bold text-white">
                    Student Dshboard</h1>
                <span className="text-slate-600 text-sm text-white pl-20">MERN Week3</span>
              </div>
        </header>

    )
}