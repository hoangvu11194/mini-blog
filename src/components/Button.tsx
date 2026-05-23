import React from "react";

type ButtonProps = {
    onClick: () => void;
    children: React.ReactNode;
};

function Button({ onClick, children }: ButtonProps) {
    console.log("Button rendered");
    return (
        <button onClick={onClick}>
            {children}
        </button>
    );
}

export default React.memo(Button); //React.memo, hạn chế render lại khi props không thay đổi, giúp tối ưu hiệu suất cho component Button.