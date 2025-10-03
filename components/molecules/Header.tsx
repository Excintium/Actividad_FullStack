import {Layout} from "antd";
import ButtonHeader from "../atoms/ButtonHeader";
import LogoHeader from "../atoms/LogoHeader";
import ButtonProfileHeader from "../atoms/ButtonProfileHeader";
import ButtonColor from "../atoms/ButtonColor";



const HeaderPantufla = () => {
    return (
        <Layout style={{ justifyContent: "space-between", flexDirection: "row" }}>
            <Layout>
                <LogoHeader text={"My Profile"}/>
            </Layout>
              <Layout style = {{flexDirection: "row"}}>
                 <ButtonHeader  text={"Browse"}/>
                 <ButtonHeader text={"My Learning"}/>
                    <ButtonColor text={"Wishlist"} color={true}/>
              </Layout>
                <Layout>
                    <ButtonProfileHeader/>
                </Layout>

        </Layout>


    )
}

export default HeaderPantufla;