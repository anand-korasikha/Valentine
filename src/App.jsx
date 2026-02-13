import { useState } from 'react'
import './App.css'

function App() {
    const [noCount, setNoCount] = useState(0)
    const [yesPressed, setYesPressed] = useState(false)
    const [noPosition, setNoPosition] = useState({ x: 0, y: 0 })

    const yesButtonSize = 100 + noCount * 20
    const noButtonSize = Math.max(60 - noCount * 5, 30)

    const handleNoClick = () => {
        setNoCount(noCount + 1)
        // Move the No button to a random position
        const randomX = Math.random() * 60 - 30
        const randomY = Math.random() * 60 - 30
        setNoPosition({ x: randomX, y: randomY })
    }

    const handleYesClick = () => {
        setYesPressed(true)
    }

    const getNoButtonText = () => {
        const phrases = [
            'No',
            'Are you sure?',
            'Really?',
            'Think again!',
            'Last chance!',
            'Surely not?',
            'You might regret this!',
            'Give it another thought!',
            'Are you absolutely certain?',
            'This could be a mistake!',
            'No way!',
            'Nope!',
        ]
        return phrases[Math.min(noCount, phrases.length - 1)]
    }

    return (
        <div className="app">
            {/* Animated background love symbols */}
            <div className="hearts-background">
                {[...Array(20)].map((_, i) => {
                    const symbols = ['❤️', '💕', '💖', '💗', '💝', '💘', '🌹', '💋', '💑', '💞'];
                    const symbol = symbols[i % symbols.length];
                    return (
                        <div
                            key={i}
                            className="heart-float"
                            style={{
                                left: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 5}s`,
                                animationDuration: `${8 + Math.random() * 4}s`,
                            }}
                        >
                            {symbol}
                        </div>
                    );
                })}
            </div>

            {!yesPressed ? (
                <div className="question-container">
                    <h1 className="title">Alekhya, Will you be my Valentine? 💝</h1>
                    <p className="subtitle">Choose wisely... 😊</p>

                    <div className="gif-container">
                        <div className="animated-heart">
                            ❤️
                        </div>
                    </div>

                    <div className="buttons-container">
                        <button
                            className="yes-button"
                            style={{
                                fontSize: `${yesButtonSize * 0.25}px`,
                                padding: `${yesButtonSize * 0.15}px ${yesButtonSize * 0.3}px`,
                            }}
                            onClick={handleYesClick}
                        >
                            Yes! 💖
                        </button>

                        <button
                            className="no-button"
                            style={{
                                fontSize: `${noButtonSize * 0.3}px`,
                                padding: `${noButtonSize * 0.2}px ${noButtonSize * 0.4}px`,
                                transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
                            }}
                            onClick={handleNoClick}
                        >
                            {getNoButtonText()}
                        </button>
                    </div>

                    {noCount > 0 && (
                        <p className="hint-text">
                            The "Yes" button is growing... Maybe it's a sign? 😉
                        </p>
                    )}
                </div>
            ) : (
                <div className="success-container">
                    <h1 className="success-title">Yay! 🎉💕</h1>
                    <p className="success-message">
                        I knew you'd say yes! You've made me the happiest! 💝
                    </p>
                    <div className="celebration-gif">
                        <div className="animated-celebration">
                            <div className="celebration-heart">💕</div>
                            <div className="celebration-heart">💖</div>
                            <div className="celebration-heart">💗</div>
                        </div>
                    </div>
                    <div className="hearts-explosion">
                        {[...Array(20)].map((_, i) => (
                            <div
                                key={i}
                                className="heart-particle"
                                style={{
                                    left: `${50 + (Math.random() - 0.5) * 100}%`,
                                    animationDelay: `${Math.random() * 0.5}s`,
                                }}
                            >
                                ❤️
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export default App
