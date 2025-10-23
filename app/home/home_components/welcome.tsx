import DecryptedText from "~/components/DecryptedText";

export function Welcome() {
    return (
        <div className="bg-linear-to-b from-[#3F0559bf] via-[#3C2C43af] to-[#2B1933ff] w-[70%] h-3/4 rounded-sm border-[#F511682F] border-2 items-center justify-center flex flex-col">
            <div className="text-3xl md:text-5xl lg:text-4xl font-bold text-white mb-6 text-center">
                    <DecryptedText
                text="Hi, I’m Kamil Kupisz."
                useOriginalCharsOnly={true}
                speed={80}
                sequential={true}
                maxIterations={10}
                characters="ABCD1234!?"
                className="revealed"
                animateOn="view"
                parentClassName="all-letters"
                encryptedClassName="encrypted"
                />
                <br />
                <DecryptedText
                text="I create modern web applications and websites."
                useOriginalCharsOnly={true}
                speed={60}
                sequential={true}
                maxIterations={10}
                characters="ABCD1234!?"
                className="revealed"
                animateOn="view"
                parentClassName="all-letters"
                encryptedClassName="encrypted"
                />
                <DecryptedText
                text="This is my corner of the web — a few projects that show how I approach coding."
                useOriginalCharsOnly={true}
                speed={30}
                sequential={true}
                maxIterations={10}
                characters="ABCD1234!?"
                className="revealed"
                animateOn="view"
                parentClassName="all-letters"
                encryptedClassName="encrypted"
                />
            </div>
        </div>

          
    )
}