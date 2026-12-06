import React from "react";
import Flex from "../components/Flex";
import Container from "../components/Container";
import { Image } from "../components/Image";
import Logo from "../assets/Logo.png";
import { Link } from "react-router-dom";
import Button from "../components/Button";


const Header = () => {
  return (
    <div className="py-5 bg-[#243049] border-b border-b-[#EF4444]">
      <Container>
      <Flex className={"justify-between"}>
          <div className="">
           <Image imgsrc={Logo} imgAlt="Logo"/>
          </div>
        <div className="">
            <ul className="flex gap-x-10 items-center text-[#94A3B8]">
                <li className={'hover:text-[#EF4444]'}><Link to={"/"}>Home</Link></li>
                <li className={'hover:text-[#EF4444]'}><Link to={"/about"}>About</Link></li>
                <li className={'hover:text-[#EF4444]'}>Skills</li>
                <li className={'hover:text-[#EF4444]'}>Projects</li>
                <li className={'hover:text-[#EF4444]'}>Experience</li>
                <li className={'hover:text-[#EF4444]'}>Contact</li>
            </ul>
        </div>
        <div className="">
            <Button btnName={'Download'} />
        </div>
        </Flex>
      </Container>
    </div>
  );
};

export default Header;