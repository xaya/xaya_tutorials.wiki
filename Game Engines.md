# Game Engines

As previously mentioned, XAYA supports any game engine, such as Unreal Engine or Unity.

In essence, there are 3 components to games on XAYA. 

1. XAYA daemon
2. Game State Processor (GSP)
3. Front end

![Game State Processor](img/gsp-with-front-end.png)

You will be developing both the game logic in the GSP and the front end with your games.

The front end can be developed in any language or with any engine you like. The same is true for the GSP although we only provide C++ examples and C# using our provided wrapper.

Your users can play your game in a decentralised way or through a relay service.

In a decentralised way, your front end will send transactions to the xaya daemon and receive your current CHI balance, whilst receiving the state of the game and other information from the GSP.

It's also possible to host the GSP with the XAYA daemon on a centralised server so that clients can receive the game state and have their transactions (game moves) forwarded to the blockchain while not having to download the full blockchain locally.  This will work especially well for mobile clients.

More tools to simplify these processes will be coming.




<!-- When you create your XAYA game with Unreal Engine or Unity, you have options when deciding how to program your game. Recall the basic architecture of a game built on XAYA:


The red libxayagame and xayad are "black box" components that simply do work for you. 

The green game logic and front end are what you need to program yourself. This is all your game code, both back end and front end.

The front end is done in Unreal or Unity, so you'll be writing code for that as normal.

However, the game logic portion can be in any language, so you can write this in C++ or C# or even Haskell or Erlang if you so choose. The choice is yours.

For an example of this in practice, see the XAYAWrapper project in the [xayalib_unity](https://github.com/xaya/xayalib_unity) repository. -->
