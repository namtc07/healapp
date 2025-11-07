import React from "react";

const Footer = () => (
  <div className="h-32 bg-[#414141] flex justify-center items-center">
    <div className="flex flex-wrap gap-11 text-white font-light max-w-6xl px-4">
      <a href="#" className="hover:opacity-80">
        会員登録
      </a>
      <a href="#" className="hover:opacity-80">
        運営会社
      </a>
      <a href="#" className="hover:opacity-80">
        利用規約
      </a>
      <a href="#" className="hover:opacity-80">
        個人情報の取扱について
      </a>
      <a href="#" className="hover:opacity-80">
        特定商取引法に基づく表記
      </a>
      <a href="#" className="hover:opacity-80">
        お問い合わせ
      </a>
    </div>
  </div>
);

export default Footer;
