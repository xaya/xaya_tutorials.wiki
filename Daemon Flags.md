# Daemon Flags

For a full list of daemon flags, open a command line or terminal and run:

	xayad -?

The following documents some of the differences between xayad and bitcoind.

# Unique to XAYA

There are several flags that are unique to XAYA and xayad.

Options:

  -namehistory
       Keep track of the full name history (default: 0)

ZeroMQ notification options:

  -trackgame=<game>
       Enable tracking of the listed game for the Xaya game interface

  -zmqpubgameblocks=<address>
       Enable publication of game data for block attach/detach events in
       <address>

RPC server options:

  -maxgameblockattaches=<n>
       Sets the maximum number of attach steps sent for a single
       game_sendupdates request (default: 1000)

  -nameencoding=<enc>
       Sets the default encoding used for names in the RPC interface (default:
       utf8)

  -valueencoding=<enc>
       Sets the default encoding used for values in the RPC interface (default:
       ascii)













