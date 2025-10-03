import React from 'react';
import { Button } from "antd";
import {AntDesignOutlined} from "@ant-design/icons";


interface ButtonHeaderProps {
    text: string
}


const LogoHeader = ({text}: ButtonHeaderProps) => {
    return(
        <Button type="link" size="large" icon={<AntDesignOutlined />}>
            {text}
        </Button>
    )
}

export default LogoHeader;