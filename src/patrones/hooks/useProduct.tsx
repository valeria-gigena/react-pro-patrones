import React from 'react'

export const useProduct = (initialValue: number) => {
    const [counter, setCounter] = React.useState(initialValue);
    return (
        {
            counter,
            inscreaseBy: (value: number) => {
                setCounter(prev => Math.max(prev + value, 0));
            }
        }
    )
}
