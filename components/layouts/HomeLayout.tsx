import React from "react";
import {App, Layout} from "antd";
import HeaderPantufla from "../molecules/Header";
import MainBanner from "../organisms/MainBanner";


const {Header, Footer, Content} = Layout;
const HomeLayout =()=>{
    return (
        <Layout style = {layoutStyle}>
            <Header style={headerStyle}>
                <HeaderPantufla/>

            </Header>
            <Layout>
                <Content style = {contentStyle}>
                    <MainBanner/>

                    </Content>
            </Layout>
            <Footer style = {footerStyle}>

            </Footer>
        </Layout>
    )
}

const headerStyle: React.CSSProperties = {
    textAlign: 'center',
    color: '#11C5B4FF',
    height: 64,
    paddingInline: 48,
    lineHeight: '64px',
    backgroundColor: '#11C5B4FF',
};

const contentStyle: React.CSSProperties = {
    textAlign: 'center',
    minHeight: 120,
    lineHeight: '120px',
    color: '#11C5B4FF',
    backgroundColor: '#11C5B4FF',
};

const footerStyle: React.CSSProperties = {
    textAlign: 'center',
    color: '#11C5B4FF',
    backgroundColor: '#11C5B4FF',
};

const layoutStyle = {
    borderRadius: 8,
    overflow: 'hidden'
};



export default HomeLayout;