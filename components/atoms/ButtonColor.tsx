import React from 'react';
import { Button } from "antd";
import { AntDesignOutlined } from '@ant-design/icons';

interface ButtonHeaderProps {
    text: string,
    color: boolean
}

const ButtonColor = ({text, color}: ButtonHeaderProps) => {
    return(
        <Button color={color?"default":"geekblue"} type="default" size="large" icon={<AntDesignOutlined />}>
            {text}
        </Button>
    )
}
export default ButtonColor;

