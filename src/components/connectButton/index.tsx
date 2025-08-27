import { useAccount, useConnect, useDisconnect } from "wagmi"

export const ConnectButton = () => {

    const { address } = useAccount()
    const { connect, connectors } = useConnect()
    const { disconnect } = useDisconnect()
    const isConnected = !!address

    return <div>
        {isConnected ? (
            <button onClick={() => disconnect()}>Disconnect</button>
        ) : (
            connectors.map((connector) => (
                <button key={connector.uid} onClick={() => connect({ connector })}>
                    {connector.name}
                </button>
            ))
        )}
    </div>
}