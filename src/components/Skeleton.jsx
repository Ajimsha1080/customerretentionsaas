import React from 'react';

const Skeleton = ({ width = '100%', height = '1rem', borderRadius = '0.25rem', style = {} }) => {
    return (
        <div
            className="skeleton"
            style={{
                width,
                height,
                borderRadius,
                ...style
            }}
        />
    );
};

export default Skeleton;
