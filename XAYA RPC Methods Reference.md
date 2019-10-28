# XAYA RPC Commands Reference

This is an exhaustive list of available RPC commands that you can issue to xayad.

<!-- Welcome to the Xaya RPC console.

Use up and down arrows to navigate history, and Ctrl-L to clear screen.

Type help for an overview of available commands.

For more information on using this console type help-console. -->

**NOTE:** The `curl` commands are for use on Linux systems. To use them in a Windows command line, you must escape all the quotes `"` as `\"` and **then** change the single quotes `'` to double quotes `"`. 

## == <a id="Blockchain"><a>Blockchain ==

##### <a id="getbestblockhash"><a>getbestblockhash

	Returns the hash of the best (tip) block in the longest blockchain.

	Result:
	"hex"      (string) the block hash, hex-encoded

	Examples:
	> xaya-cli getbestblockhash 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getbestblockhash", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getblock"><a>getblock "blockhash" ( verbosity ) 

	If verbosity is 0, returns a string that is serialized, hex-encoded data for block 'hash'.
	If verbosity is 1, returns an Object with information about block <hash>.
	If verbosity is 2, returns an Object with information about block <hash> and information about each transaction. 

	Arguments:
	1. "blockhash"          (string, required) The block hash
	2. verbosity              (numeric, optional, default=1) 0 for hex-encoded data, 1 for a json object, and 2 for json object with transaction data

	Result (for verbosity = 0):
	"data"             (string) A string that is serialized, hex-encoded data for block 'hash'.

	Result (for verbosity = 1):
	{
	  "hash" : "hash",     (string) the block hash (same as provided)
	  "confirmations" : n,   (numeric) The number of confirmations, or -1 if the block is not on the main chain
	  "size" : n,            (numeric) The block size
	  "strippedsize" : n,    (numeric) The block size excluding witness data
	  "weight" : n           (numeric) The block weight as defined in BIP 141
	  "height" : n,          (numeric) The block height or index
	  "version" : n,         (numeric) The block version
	  "versionHex" : "00000000", (string) The block version formatted in hexadecimal
	  "merkleroot" : "xxxx", (string) The merkle root
	  "tx" : [               (array of string) The transaction ids
	     "transactionid"     (string) The transaction id
	     ,...
	  ],
	  "time" : ttt,          (numeric) The block time in seconds since epoch (Jan 1 1970 GMT)
	  "mediantime" : ttt,    (numeric) The median block time in seconds since epoch (Jan 1 1970 GMT)
	  "nonce" : n,           (numeric) The nonce
	  "chainwork" : "xxxx",  (string) Expected number of hashes required to produce the chain up to this block (in hex)
	  "nTx" : n,             (numeric) The number of transactions in the block.
	  "powdata" : {...},     (json object) The block's attached PoW data
	  "rngseed" : "xxx",     (string) Hex-encoded seed that may be used for (not fully secure) random numbers in games
	  "previousblockhash" : "hash",  (string) The hash of the previous block
	  "nextblockhash" : "hash"       (string) The hash of the next block
	}

	Result (for verbosity = 2):
	{
	  ...,                     Same output as verbosity = 1.
	  "tx" : [               (array of Objects) The transactions in the format of the getrawtransaction RPC. Different from verbosity = 1 "tx" result.
		 ,...
	  ],
	  ,...                     Same output as verbosity = 1.
	}

	Examples:
	> xaya-cli getblock "00000000c937983704a73af28acdec37b049d214adbda81d7e2a3dd146f6ed09"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblock", "params": ["00000000c937983704a73af28acdec37b049d214adbda81d7e2a3dd146f6ed09"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/


##### <a id="getblockchaininfo"><a>getblockchaininfo

	Returns an object containing various state info regarding blockchain processing.

	Result:
	{
	  "chain": "xxxx",              (string) current network name as defined in BIP70 (main, test, regtest)
	  "blocks": xxxxxx,             (numeric) the current number of blocks processed in the server
	  "headers": xxxxxx,            (numeric) the current number of headers we have validated
	  "bestblockhash": "...",       (string) the hash of the currently best block
	  "mediantime": xxxxxx,         (numeric) median time for the current best block
	  "verificationprogress": xxxx, (numeric) estimate of verification progress [0..1]
	  "initialblockdownload": xxxx, (bool) (debug information) estimate of whether this node is in Initial Block Download mode.
	  "chainwork": "xxxx"           (string) total amount of work in active chain, in hexadecimal
	  "size_on_disk": xxxxxx,       (numeric) the estimated size of the block and undo files on disk
	  "pruned": xx,                 (boolean) if the blocks are subject to pruning
	  "pruneheight": xxxxxx,        (numeric) lowest-height complete block stored (only present if pruning is enabled)
	  "automatic_pruning": xx,      (boolean) whether automatic pruning is enabled (only present if pruning is enabled)
	  "prune_target_size": xxxxxx,  (numeric) the target size used by pruning (only present if automatic pruning is enabled)
	  "softforks": [                (array) status of softforks in progress
	     {
		"id": "xxxx",           (string) name of softfork
		"version": xx,          (numeric) block version
		"reject": {             (object) progress toward rejecting pre-softfork blocks
		   "status": xx,        (boolean) true if threshold reached
		},
	     }, ...
	  ],
	  "bip9_softforks": {           (object) status of BIP9 softforks in progress
	     "xxxx" : {                 (string) name of the softfork
		"status": "xxxx",       (string) one of "defined", "started", "locked_in", "active", "failed"
		"bit": xx,              (numeric) the bit (0-28) in the block version field used to signal this softfork (only for "started" status)
		"startTime": xx,        (numeric) the minimum median time past of a block at which the bit gains its meaning
		"timeout": xx,          (numeric) the median time past of a block at which the deployment is considered failed if not yet locked in
		"since": xx,            (numeric) height of the first block to which the status applies
		"statistics": {         (object) numeric statistics about BIP9 signalling for a softfork (only for "started" status)
		   "period": xx,        (numeric) the length in blocks of the BIP9 signalling period 
		   "threshold": xx,     (numeric) the number of blocks with the version bit set required to activate the feature 
		   "elapsed": xx,       (numeric) the number of blocks elapsed since the beginning of the current period 
		   "count": xx,         (numeric) the number of blocks with the version bit set in the current period 
		   "possible": xx       (boolean) returns false if there are not enough blocks left in this period to pass activation threshold 
		}
	     }
	  }
	  "warnings" : "...",           (string) any network and blockchain warnings.
	}

	Examples:
	> xaya-cli getblockchaininfo 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblockchaininfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getblockcount"><a>getblockcount

	Returns the number of blocks in the longest blockchain.

	Result:
	n    (numeric) The current block count

	Examples:
	> xaya-cli getblockcount 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblockcount", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/


##### <a id="getblockhash"><a>getblockhash height

	Returns hash of block in best-block-chain at height provided.

	Arguments:
	1. height         (numeric, required) The height index

	Result:
	"hash"         (string) The block hash

	Examples:
	> xaya-cli getblockhash 1000
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblockhash", "params": [1000] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getblockheader"><a>getblockheader "hash" ( verbose )

	If verbose is false, returns a string that is serialized, hex-encoded data for blockheader 'hash'.
	If verbose is true, returns an Object with information about blockheader <hash>.

	Arguments:
	1. "hash"          (string, required) The block hash
	2. verbose           (boolean, optional, default=true) true for a json object, false for the hex-encoded data

	Result (for verbose = true):
	{
	  "hash" : "hash",     (string) the block hash (same as provided)
	  "confirmations" : n,   (numeric) The number of confirmations, or -1 if the block is not on the main chain
	  "height" : n,          (numeric) The block height or index
	  "version" : n,         (numeric) The block version
	  "versionHex" : "00000000", (string) The block version formatted in hexadecimal
	  "merkleroot" : "xxxx", (string) The merkle root
	  "time" : ttt,          (numeric) The block time in seconds since epoch (Jan 1 1970 GMT)
	  "mediantime" : ttt,    (numeric) The median block time in seconds since epoch (Jan 1 1970 GMT)
	  "nonce" : n,           (numeric) The nonce
	  "chainwork" : "0000...1f3"     (string) Expected number of hashes required to produce the current chain (in hex)
	  "nTx" : n,             (numeric) The number of transactions in the block.
	  "previousblockhash" : "hash",  (string) The hash of the previous block
	  "nextblockhash" : "hash",      (string) The hash of the next block
	}

	Result (for verbose=false):
	"data"             (string) A string that is serialized, hex-encoded data for block 'hash'.

	Examples:
	> xaya-cli getblockheader "00000000c937983704a73af28acdec37b049d214adbda81d7e2a3dd146f6ed09"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblockheader", "params": ["00000000c937983704a73af28acdec37b049d214adbda81d7e2a3dd146f6ed09"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/


##### <a id="getblockstats"><a>getblockstats hash\_or\_height ( stats )

	Compute per block statistics for a given window. All amounts are in satoshis.
	It won't work for some heights with pruning.
	It won't work without -txindex for utxo_size_inc, *fee or *feerate stats.

	Arguments:
	1. "hash_or_height"     (string or numeric, required) The block hash or height of the target block
	2. "stats"              (array,  optional) Values to plot, by default all values (see result below)
	    [
	      "height",         (string, optional) Selected statistic
	      "time",           (string, optional) Selected statistic
	      ,...
	    ]

	Result:
	{                           (json object)
	  "avgfee": xxxxx,          (numeric) Average fee in the block
	  "avgfeerate": xxxxx,      (numeric) Average feerate (in satoshis per virtual byte)
	  "avgtxsize": xxxxx,       (numeric) Average transaction size
	  "blockhash": xxxxx,       (string) The block hash (to check for potential reorgs)
	  "feerate_percentiles": [  (array of numeric) Feerates at the 10th, 25th, 50th, 75th, and 90th percentile weight unit (in satoshis per virtual byte)
	      "10th_percentile_feerate",      (numeric) The 10th percentile feerate
	      "25th_percentile_feerate",      (numeric) The 25th percentile feerate
	      "50th_percentile_feerate",      (numeric) The 50th percentile feerate
	      "75th_percentile_feerate",      (numeric) The 75th percentile feerate
	      "90th_percentile_feerate",      (numeric) The 90th percentile feerate
	  ],
	  "height": xxxxx,          (numeric) The height of the block
	  "ins": xxxxx,             (numeric) The number of inputs (excluding coinbase)
	  "maxfee": xxxxx,          (numeric) Maximum fee in the block
	  "maxfeerate": xxxxx,      (numeric) Maximum feerate (in satoshis per virtual byte)
	  "maxtxsize": xxxxx,       (numeric) Maximum transaction size
	  "medianfee": xxxxx,       (numeric) Truncated median fee in the block
	  "mediantime": xxxxx,      (numeric) The block median time past
	  "mediantxsize": xxxxx,    (numeric) Truncated median transaction size
	  "minfee": xxxxx,          (numeric) Minimum fee in the block
	  "minfeerate": xxxxx,      (numeric) Minimum feerate (in satoshis per virtual byte)
	  "mintxsize": xxxxx,       (numeric) Minimum transaction size
	  "outs": xxxxx,            (numeric) The number of outputs
	  "subsidy": xxxxx,         (numeric) The block subsidy
	  "swtotal_size": xxxxx,    (numeric) Total size of all segwit transactions
	  "swtotal_weight": xxxxx,  (numeric) Total weight of all segwit transactions divided by segwit scale factor (4)
	  "swtxs": xxxxx,           (numeric) The number of segwit transactions
	  "time": xxxxx,            (numeric) The block time
	  "total_out": xxxxx,       (numeric) Total amount in all outputs (excluding coinbase and thus reward [ie subsidy + totalfee])
	  "total_size": xxxxx,      (numeric) Total size of all non-coinbase transactions
	  "total_weight": xxxxx,    (numeric) Total weight of all non-coinbase transactions divided by segwit scale factor (4)
	  "totalfee": xxxxx,        (numeric) The fee total
	  "txs": xxxxx,             (numeric) The number of transactions (excluding coinbase)
	  "utxo_increase": xxxxx,   (numeric) The increase/decrease in the number of unspent outputs
	  "utxo_size_inc": xxxxx,   (numeric) The increase/decrease in size for the utxo index (not discounting op_return and similar)
	}

	Examples:
	> xaya-cli getblockstats 1000 '["minfeerate","avgfeerate"]'
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblockstats", "params": [1000 '["minfeerate","avgfeerate"]'] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/


##### <a id="getchaintips"><a>getchaintips

	Return information about all known tips in the block tree, including the main chain as well as orphaned branches.

	Result:
	[
	  {
	    "height": xxxx,         (numeric) height of the chain tip
	    "hash": "xxxx",         (string) block hash of the tip
	    "branchlen": 0          (numeric) zero for main chain
	    "status": "active"      (string) "active" for the main chain
	  },
	  {
	    "height": xxxx,
	    "hash": "xxxx",
	    "branchlen": 1          (numeric) length of branch connecting the tip to the main chain
	    "status": "xxxx"        (string) status of the chain (active, valid-fork, valid-headers, headers-only, invalid)
	  }
	]
	Possible values for status:
	1.  "invalid"               This branch contains at least one invalid block
	2.  "headers-only"          Not all blocks for this branch are available, but the headers are valid
	3.  "valid-headers"         All blocks are available for this branch, but they were never fully validated
	4.  "valid-fork"            This branch is not part of the active chain, but is fully validated
	5.  "active"                This is the tip of the active main chain, which is certainly valid

	Examples:
	> xaya-cli getchaintips 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getchaintips", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/


##### <a id="getchaintxstats"><a>getchaintxstats ( nblocks blockhash )

	Compute statistics about the total number and rate of transactions in the chain.

	Arguments:
	1. nblocks      (numeric, optional) Size of the window in number of blocks (default: one month).
	2. "blockhash"  (string, optional) The hash of the block that ends the window.

	Result:
	{
	  "time": xxxxx,                         (numeric) The timestamp for the final block in the window in UNIX format.
	  "txcount": xxxxx,                      (numeric) The total number of transactions in the chain up to that point.
	  "window_final_block_hash": "...",      (string) The hash of the final block in the window.
	  "window_block_count": xxxxx,           (numeric) Size of the window in number of blocks.
	  "window_tx_count": xxxxx,              (numeric) The number of transactions in the window. Only returned if "window_block_count" is > 0.
	  "window_interval": xxxxx,              (numeric) The elapsed time in the window in seconds. Only returned if "window_block_count" is > 0.
	  "txrate": x.xx,                        (numeric) The average rate of transactions per second in the window. Only returned if "window_interval" is > 0.
	}

	Examples:
	> xaya-cli getchaintxstats 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getchaintxstats", "params": [2016] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/


##### <a id="getdifficulty"><a>getdifficulty

	Returns the proof-of-work difficulty as a multiple of the minimum difficulty.

	Result:
	{
	  "sha256d": x,              (numeric) Difficulty for SHA256D
	  "neoscrypt": x,            (numeric) Difficulty for Neoscrypt
	}

	Examples:
	> xaya-cli getdifficulty 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getdifficulty", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getmempoolancestors"><a>getmempoolancestors txid ( verbose )

	If txid is in the mempool, returns all in-mempool ancestors.

	Arguments:
	1. "txid"                 (string, required) The transaction id (must be in mempool)
	2. verbose                  (boolean, optional, default=false) True for a json object, false for array of transaction ids

	Result (for verbose = false):
	[                       (json array of strings)
	  "transactionid"           (string) The transaction id of an in-mempool ancestor transaction
	  ,...
	]

	Result (for verbose = true):
	{                           (json object)
	  "transactionid" : {       (json object)
	    "size" : n,             (numeric) virtual transaction size as defined in BIP 141. This is different from actual serialized size for witness transactions as witness data is discounted.
	    "fee" : n,              (numeric) transaction fee in CHI (DEPRECATED)
	    "modifiedfee" : n,      (numeric) transaction fee with fee deltas used for mining priority (DEPRECATED)
	    "time" : n,             (numeric) local time transaction entered pool in seconds since 1 Jan 1970 GMT
	    "height" : n,           (numeric) block height when transaction entered pool
	    "descendantcount" : n,  (numeric) number of in-mempool descendant transactions (including this one)
	    "descendantsize" : n,   (numeric) virtual transaction size of in-mempool descendants (including this one)
	    "descendantfees" : n,   (numeric) modified fees (see above) of in-mempool descendants (including this one) (DEPRECATED)
	    "ancestorcount" : n,    (numeric) number of in-mempool ancestor transactions (including this one)
	    "ancestorsize" : n,     (numeric) virtual transaction size of in-mempool ancestors (including this one)
	    "ancestorfees" : n,     (numeric) modified fees (see above) of in-mempool ancestors (including this one) (DEPRECATED)
	    "wtxid" : hash,         (string) hash of serialized transaction, including witness data
	    "fees" : {
		"base" : n,         (numeric) transaction fee in CHI
		"modified" : n,     (numeric) transaction fee with fee deltas used for mining priority in CHI
		"ancestor" : n,     (numeric) modified fees (see above) of in-mempool ancestors (including this one) in CHI
		"descendant" : n,   (numeric) modified fees (see above) of in-mempool descendants (including this one) in CHI
	    }
	    "depends" : [           (array) unconfirmed transactions used as inputs for this transaction
		"transactionid",    (string) parent transaction id
	       ... ]
	    "spentby" : [           (array) unconfirmed transactions spending outputs from this transaction
		"transactionid",    (string) child transaction id
	       ... ]
	    "bip125-replaceable" : true|false,  (boolean) Whether this transaction could be replaced due to BIP125 (replace-by-fee)
	  }, ...
	}

	Examples:
	> xaya-cli getmempoolancestors "mytxid"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getmempoolancestors", "params": ["mytxid"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/




##### <a id="getmempooldescendants"><a>getmempooldescendants txid ( verbose )

	If txid is in the mempool, returns all in-mempool descendants.

	Arguments:
	1. "txid"                 (string, required) The transaction id (must be in mempool)
	2. verbose                  (boolean, optional, default=false) True for a json object, false for array of transaction ids

	Result (for verbose = false):
	[                       (json array of strings)
	  "transactionid"           (string) The transaction id of an in-mempool descendant transaction
	  ,...
	]

	Result (for verbose = true):
	{                           (json object)
	  "transactionid" : {       (json object)
	    "size" : n,             (numeric) virtual transaction size as defined in BIP 141. This is different from actual serialized size for witness transactions as witness data is discounted.
	    "fee" : n,              (numeric) transaction fee in CHI (DEPRECATED)
	    "modifiedfee" : n,      (numeric) transaction fee with fee deltas used for mining priority (DEPRECATED)
	    "time" : n,             (numeric) local time transaction entered pool in seconds since 1 Jan 1970 GMT
	    "height" : n,           (numeric) block height when transaction entered pool
	    "descendantcount" : n,  (numeric) number of in-mempool descendant transactions (including this one)
	    "descendantsize" : n,   (numeric) virtual transaction size of in-mempool descendants (including this one)
	    "descendantfees" : n,   (numeric) modified fees (see above) of in-mempool descendants (including this one) (DEPRECATED)
	    "ancestorcount" : n,    (numeric) number of in-mempool ancestor transactions (including this one)
	    "ancestorsize" : n,     (numeric) virtual transaction size of in-mempool ancestors (including this one)
	    "ancestorfees" : n,     (numeric) modified fees (see above) of in-mempool ancestors (including this one) (DEPRECATED)
	    "wtxid" : hash,         (string) hash of serialized transaction, including witness data
	    "fees" : {
		"base" : n,         (numeric) transaction fee in CHI
		"modified" : n,     (numeric) transaction fee with fee deltas used for mining priority in CHI
		"ancestor" : n,     (numeric) modified fees (see above) of in-mempool ancestors (including this one) in CHI
		"descendant" : n,   (numeric) modified fees (see above) of in-mempool descendants (including this one) in CHI
	    }
	    "depends" : [           (array) unconfirmed transactions used as inputs for this transaction
		"transactionid",    (string) parent transaction id
	       ... ]
	    "spentby" : [           (array) unconfirmed transactions spending outputs from this transaction
		"transactionid",    (string) child transaction id
	       ... ]
	    "bip125-replaceable" : true|false,  (boolean) Whether this transaction could be replaced due to BIP125 (replace-by-fee)
	  }, ...
	}

	Examples:
	> xaya-cli getmempooldescendants "mytxid"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getmempooldescendants", "params": ["mytxid"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/





##### <a id="getmempoolentry"><a>getmempoolentry txid

	Returns mempool data for given transaction

	Arguments:
	1. "txid"                   (string, required) The transaction id (must be in mempool)

	Result:
	{                           (json object)
	    "size" : n,             (numeric) virtual transaction size as defined in BIP 141. This is different from actual serialized size for witness transactions as witness data is discounted.
	    "fee" : n,              (numeric) transaction fee in CHI (DEPRECATED)
	    "modifiedfee" : n,      (numeric) transaction fee with fee deltas used for mining priority (DEPRECATED)
	    "time" : n,             (numeric) local time transaction entered pool in seconds since 1 Jan 1970 GMT
	    "height" : n,           (numeric) block height when transaction entered pool
	    "descendantcount" : n,  (numeric) number of in-mempool descendant transactions (including this one)
	    "descendantsize" : n,   (numeric) virtual transaction size of in-mempool descendants (including this one)
	    "descendantfees" : n,   (numeric) modified fees (see above) of in-mempool descendants (including this one) (DEPRECATED)
	    "ancestorcount" : n,    (numeric) number of in-mempool ancestor transactions (including this one)
	    "ancestorsize" : n,     (numeric) virtual transaction size of in-mempool ancestors (including this one)
	    "ancestorfees" : n,     (numeric) modified fees (see above) of in-mempool ancestors (including this one) (DEPRECATED)
	    "wtxid" : hash,         (string) hash of serialized transaction, including witness data
	    "fees" : {
		"base" : n,         (numeric) transaction fee in CHI
		"modified" : n,     (numeric) transaction fee with fee deltas used for mining priority in CHI
		"ancestor" : n,     (numeric) modified fees (see above) of in-mempool ancestors (including this one) in CHI
		"descendant" : n,   (numeric) modified fees (see above) of in-mempool descendants (including this one) in CHI
	    }
	    "depends" : [           (array) unconfirmed transactions used as inputs for this transaction
		"transactionid",    (string) parent transaction id
	       ... ]
	    "spentby" : [           (array) unconfirmed transactions spending outputs from this transaction
		"transactionid",    (string) child transaction id
	       ... ]
	    "bip125-replaceable" : true|false,  (boolean) Whether this transaction could be replaced due to BIP125 (replace-by-fee)
	}

	Examples:
	> xaya-cli getmempoolentry "mytxid"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getmempoolentry", "params": ["mytxid"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/


##### <a id="getmempoolinfo"><a>getmempoolinfo

	Returns details on the active state of the TX memory pool.

	Result:
	{
	  "size": xxxxx,               (numeric) Current tx count
	  "bytes": xxxxx,              (numeric) Sum of all virtual transaction sizes as defined in BIP 141. Differs from actual serialized size because witness data is discounted
	  "usage": xxxxx,              (numeric) Total memory usage for the mempool
	  "maxmempool": xxxxx,         (numeric) Maximum memory usage for the mempool
	  "mempoolminfee": xxxxx       (numeric) Minimum fee rate in CHI/kB for tx to be accepted. Is the maximum of minrelaytxfee and minimum mempool fee
	  "minrelaytxfee": xxxxx       (numeric) Current minimum relay fee for transactions
	}

	Examples:
	> xaya-cli getmempoolinfo 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getmempoolinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/



##### <a id="getrawmempool"><a>getrawmempool ( verbose )

	Returns all transaction ids in memory pool as a json array of string transaction ids.

	Hint: use getmempoolentry to fetch a specific transaction from the mempool.

	Arguments:
	1. verbose (boolean, optional, default=false) True for a json object, false for array of transaction ids

	Result: (for verbose = false):
	[                     (json array of string)
	  "transactionid"     (string) The transaction id
	  ,...
	]

	Result: (for verbose = true):
	{                           (json object)
	  "transactionid" : {       (json object)
	    "size" : n,             (numeric) virtual transaction size as defined in BIP 141. This is different from actual serialized size for witness transactions as witness data is discounted.
	    "fee" : n,              (numeric) transaction fee in CHI (DEPRECATED)
	    "modifiedfee" : n,      (numeric) transaction fee with fee deltas used for mining priority (DEPRECATED)
	    "time" : n,             (numeric) local time transaction entered pool in seconds since 1 Jan 1970 GMT
	    "height" : n,           (numeric) block height when transaction entered pool
	    "descendantcount" : n,  (numeric) number of in-mempool descendant transactions (including this one)
	    "descendantsize" : n,   (numeric) virtual transaction size of in-mempool descendants (including this one)
	    "descendantfees" : n,   (numeric) modified fees (see above) of in-mempool descendants (including this one) (DEPRECATED)
	    "ancestorcount" : n,    (numeric) number of in-mempool ancestor transactions (including this one)
	    "ancestorsize" : n,     (numeric) virtual transaction size of in-mempool ancestors (including this one)
	    "ancestorfees" : n,     (numeric) modified fees (see above) of in-mempool ancestors (including this one) (DEPRECATED)
	    "wtxid" : hash,         (string) hash of serialized transaction, including witness data
	    "fees" : {
		"base" : n,         (numeric) transaction fee in CHI
		"modified" : n,     (numeric) transaction fee with fee deltas used for mining priority in CHI
		"ancestor" : n,     (numeric) modified fees (see above) of in-mempool ancestors (including this one) in CHI
		"descendant" : n,   (numeric) modified fees (see above) of in-mempool descendants (including this one) in CHI
	    }
	    "depends" : [           (array) unconfirmed transactions used as inputs for this transaction
		"transactionid",    (string) parent transaction id
	       ... ]
	    "spentby" : [           (array) unconfirmed transactions spending outputs from this transaction
		"transactionid",    (string) child transaction id
	       ... ]
	    "bip125-replaceable" : true|false,  (boolean) Whether this transaction could be replaced due to BIP125 (replace-by-fee)
	  }, ...
	}

	Examples:
	> xaya-cli getrawmempool true
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getrawmempool", "params": [true] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/



##### <a id="gettxout"><a>gettxout "txid" n ( include\_mempool )

	Returns details about an unspent transaction output.

	Arguments:
	1. "txid"             (string, required) The transaction id
	2. "n"                (numeric, required) vout number
	3. "include_mempool"  (boolean, optional) Whether to include the mempool. Default: true.     Note that an unspent output that is spent in the mempool won't appear.

	Result:
	{
	  "bestblock":  "hash",    (string) The hash of the block at the tip of the chain
	  "confirmations" : n,       (numeric) The number of confirmations
	  "value" : x.xxx,           (numeric) The transaction value in CHI
	  "scriptPubKey" : {         (json object)
	     "asm" : "code",       (string) 
	     "hex" : "hex",        (string) 
	     "reqSigs" : n,          (numeric) Number of required signatures
	     "type" : "pubkeyhash", (string) The type, eg pubkeyhash
	     "addresses" : [          (array of string) array of xaya addresses
		"address"     (string) xaya address
		,...
	     ]
	  },
	  "coinbase" : true|false   (boolean) Coinbase or not
	}

	Examples:

	Get unspent transactions
	> xaya-cli listunspent 

	View the details
	> xaya-cli gettxout "txid" 1

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "gettxout", "params": ["txid", 1] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/



##### <a id="gettxoutproof"><a>gettxoutproof ["txid",...] ( blockhash )

	Returns a hex-encoded proof that "txid" was included in a block.

	NOTE: By default this function only works sometimes. This is when there is an
	unspent output in the utxo for this transaction. To make it always work,
	you need to maintain a transaction index, using the -txindex command line option or
	specify the block in which the transaction is included manually (by blockhash).

	Arguments:
	1. "txids"       (string) A json array of txids to filter
	    [
	      "txid"     (string) A transaction hash
	      ,...
	    ]
	2. "blockhash"   (string, optional) If specified, looks for txid in the block with this hash

	Result:
	"data"           (string) A string that is a serialized, hex-encoded data for the proof.

##### <a id="gettxoutsetinfo"><a>gettxoutsetinfo

	Returns statistics about the unspent transaction output set.
	Note this call may take some time.

	Result:
	{
	  "height":n,     (numeric) The current block height (index)
	  "bestblock": "hex",   (string) The hash of the block at the tip of the chain
	  "transactions": n,      (numeric) The number of transactions with unspent outputs
	  "txouts": n,            (numeric) The number of unspent transaction outputs
	  "bogosize": n,          (numeric) A meaningless metric for UTXO set size
	  "hash_serialized_2": "hash", (string) The serialized hash
	  "disk_size": n,         (numeric) The estimated size of the chainstate on disk
	  "total_amount": {       (json object)
	    "coins": x.xxx,       (numeric) Total amount of coins
	    "names": x.xxx,       (numeric) Amount locked in active names
	    "total": x.xxx        (numeric) Total amount in coins and names
	  }
	}

	Examples:
	> xaya-cli gettxoutsetinfo 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "gettxoutsetinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="preciousblock"><a>preciousblock "blockhash"

	Treats a block as if it were received before others with the same work.

	A later preciousblock call can override the effect of an earlier one.

	The effects of preciousblock are not retained across restarts.

	Arguments:
	1. "blockhash"   (string, required) the hash of the block to mark as precious

	Result:

	Examples:
	> xaya-cli preciousblock "blockhash"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "preciousblock", "params": ["blockhash"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="pruneblockchain"><a>pruneblockchain

	Arguments:
	1. "height"       (numeric, required) The block height to prune up to. May be set to a discrete height, or a unix timestamp
			  to prune blocks whose block time is at least 2 hours older than the provided timestamp.

	Result:
	n    (numeric) Height of the last block pruned.

	Examples:
	> xaya-cli pruneblockchain 1000
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "pruneblockchain", "params": [1000] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="savemempool"><a>savemempool

	Dumps the mempool to disk. It will fail until the previous dump is fully loaded.

	Examples:
	> xaya-cli savemempool 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "savemempool", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="scantxoutset"><a>scantxoutset <action\> ( <scanobjects\> )

	EXPERIMENTAL warning: this call may be removed or changed in future releases.

	Scans the unspent transaction output set for entries that match certain output descriptors.
	Examples of output descriptors are:
	    addr(<address>)                      Outputs whose scriptPubKey corresponds to the specified address (does not include P2PK)
	    raw(<hex script>)                    Outputs whose scriptPubKey equals the specified hex scripts
	    combo(<pubkey>)                      P2PK, P2PKH, P2WPKH, and P2SH-P2WPKH outputs for the given pubkey
	    pkh(<pubkey>)                        P2PKH outputs for the given pubkey
	    sh(multi(<n>,<pubkey>,<pubkey>,...)) P2SH-multisig outputs for the given threshold and pubkeys

	In the above, <pubkey> either refers to a fixed public key in hexadecimal notation, or to an xpub/xprv optionally followed by one
	or more path elements separated by "/", and optionally ending in "/*" (unhardened), or "/*'" or "/*h" (hardened) to specify all
	unhardened or hardened child keys.
	In the latter case, a range needs to be specified by below if different from 1000.
	For more information on output descriptors, see the documentation in the doc/descriptors.md file.

	Arguments:
	1. "action"                       (string, required) The action to execute
					      "start" for starting a scan
					      "abort" for aborting the current scan (returns true when abort was successful)
					      "status" for progress report (in %) of the current scan
	2. "scanobjects"                  (array, required) Array of scan objects
	    [                             Every scan object is either a string descriptor or an object:
		"descriptor",             (string, optional) An output descriptor
		{                         (object, optional) An object with output descriptor and metadata
		  "desc": "descriptor",   (string, required) An output descriptor
		  "range": n,             (numeric, optional) Up to what child index HD chains should be explored (default: 1000)
		},
		...
	    ]

	Result:
	{
	  "unspents": [
	    {
	    "txid" : "transactionid",     (string) The transaction id
	    "vout": n,                    (numeric) the vout value
	    "scriptPubKey" : "script",    (string) the script key
	    "amount" : x.xxx,             (numeric) The total amount in CHI of the unspent output
	    "height" : n,                 (numeric) Height of the unspent transaction output
	   }
	   ,...], 
	 "total_amount" : x.xxx,          (numeric) The total amount of all found unspent outputs in CHI
	]

##### <a id="verifychain"><a>verifychain ( checklevel nblocks )

	Verifies blockchain database.

	Arguments:
	1. checklevel   (numeric, optional, 0-4, default=3) How thorough the block verification is.
	2. nblocks      (numeric, optional, default=6, 0=all) The number of blocks to check.

	Result:
	true|false       (boolean) Verified or not

	Examples:
	> xaya-cli verifychain 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "verifychain", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="verifytxoutproof"><a>verifytxoutproof "proof"

	Verifies that a proof points to a transaction in a block, returning the transaction it commits to
	and throwing an RPC error if the block is not in our best chain

	Arguments:
	1. "proof"    (string, required) The hex-encoded proof generated by gettxoutproof

	Result:
	["txid"]      (array, strings) The txid(s) which the proof commits to, or empty array if the proof can not be validated.

## == <a id="Control"><a>Control ==

##### <a id="getmemoryinfo"><a>getmemoryinfo ("mode")

	Returns an object containing information about memory usage.
	Arguments:
	1. "mode" determines what kind of information is returned. This argument is optional, the default mode is "stats".
	  - "stats" returns general statistics about memory usage in the daemon.
	  - "mallocinfo" returns an XML string describing low-level heap state (only available if compiled with glibc 2.10+).

	Result (mode "stats"):
	{
	  "locked": {               (json object) Information about locked memory manager
	    "used": xxxxx,          (numeric) Number of bytes used
	    "free": xxxxx,          (numeric) Number of bytes available in current arenas
	    "total": xxxxxxx,       (numeric) Total number of bytes managed
	    "locked": xxxxxx,       (numeric) Amount of bytes that succeeded locking. If this number is smaller than total, locking pages failed at some point and key data could be swapped to disk.
	    "chunks_used": xxxxx,   (numeric) Number allocated chunks
	    "chunks_free": xxxxx,   (numeric) Number unused chunks
	  }
	}

##### <a id="help"><a>help ( "command" )

	List all commands, or get help for a specified command.

	Arguments:
	1. "command"     (string, optional) The command to get help on

	Result:
	"text"     (string) The help text

##### <a id="logging"><a>logging ( <include\> <exclude\> )

	Gets and sets the logging configuration.
	When called without an argument, returns the list of categories with status that are currently being debug logged or not.
	When called with arguments, adds or removes categories from debug logging and return the lists above.
	The arguments are evaluated in order "include", "exclude".
	If an item is both included and excluded, it will thus end up being excluded.
	The valid logging categories are: net, tor, mempool, http, bench, zmq, db, rpc, estimatefee, addrman, selectcoins, reindex, cmpctblock, rand, prune, proxy, mempoolrej, libevent, coindb, qt, leveldb, names, game
	In addition, the following are available as category names with special meanings:
	  - "all",  "1" : represent all logging categories.
	  - "none", "0" : even if other logging categories are specified, ignore all of them.

	Arguments:
	1. "include"        (array of strings, optional) A json array of categories to add debug logging
	     [
	       "category"   (string) the valid logging category
	       ,...
	     ]
	2. "exclude"        (array of strings, optional) A json array of categories to remove debug logging
	     [
	       "category"   (string) the valid logging category
	       ,...
	     ]

	Result:
	{                   (json object where keys are the logging categories, and values indicates its status
	  "category": 0|1,  (numeric) if being debug logged or not. 0:inactive, 1:active
	  ...
	}

	Examples:
	> xaya-cli logging "[\"all\"]" "[\"http\"]"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "logging", "params": [["all"], "[libevent]"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="stop"><a>stop

	Stop Xaya server.

##### <a id="uptime"><a>uptime

	Returns the total uptime of the server.

	Result:
	ttt        (numeric) The number of seconds that the server has been running

	Examples:
	> xaya-cli uptime 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "uptime", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/


## == <a id="Game"><a>Game ==

##### <a id="game_sendupdates"><a>game\_sendupdates "gameid" "fromblock" ("toblock")

	Send on-demand block attach/detach notifications through the game ZMQ interface.

	Arguments:
	1. "gameid"          (string, required) the gameid for which to send notifications
	2. "fromblock"       (string, required) starting block hash
	3. "toblock"         (string, optional) target block hash (defaults to current tip)

	Result:
	{
	  "toblock": xxx,    (string) the target block hash to which notifications have been triggered
	  "ancestor": xxx,   (string) hash of the common ancestor that is used
	  "reqtoken": xxx,   (string) unique string that is also set in all notifications triggered by this call
	  "steps":
	   {
	     "detach": n,    (numeric) number of detach notifications that will be sent
	     "attach": n,    (numeric) number of attach notifications that will be sent
	   },
	}

	Examples:
	> xaya-cli game_sendupdates "huc" "e5062d76e5f50c42f493826ac9920b63a8def2626fd70a5cec707ec47a4c4651"
	> xaya-cli game_sendupdates "huc" "e5062d76e5f50c42f493826ac9920b63a8def2626fd70a5cec707ec47a4c4651" "206c22b7fb26b24b344b5b238325916c8bae4513302403f9f8efaf8b4c3e61f4"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "game_sendupdates", "params": ["huc", "e5062d76e5f50c42f493826ac9920b63a8def2626fd70a5cec707ec47a4c4651"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="trackedgames"><a>trackedgames ("command" "gameid")

	Returns or modifies the list of tracked games for the game ZMQ interface.

	If called without arguments, the list of tracked games is returned.
	Otherwise, the given game is added or removed from the list.

	Arguments:
	1. "command"         (string, optional) can be "add" or "remove"
	2. "gameid"          (string, optional) the gameid to add or remove

	Result if called without arguments:
	[                    (json array) currently tracked game IDs
	  "game1",
	  "game2",
	  ...
	]

	Examples:
	> xaya-cli trackedgames 
	> xaya-cli trackedgames "add" "huc"
	> xaya-cli trackedgames "remove" "huc"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "trackedgames", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

## == <a id="Generating"><a>Generating ==

##### <a id="generate"><a>generate nblocks ( maxtries ) ( algo )

	Mine up to nblocks blocks immediately (before the RPC call returns) to an address in the wallet.

	Arguments:
	1. nblocks      (numeric, required) How many blocks are generated immediately.
	2. maxtries     (numeric, optional) How many iterations to try (default = 1000000).
	3. algo         (string, optional) Which mining algorithm to use (default: neoscrypt).

	Result:
	[ blockhashes ]     (array) hashes of blocks generated

	Examples:

	Generate 11 blocks
	> xaya-cli generate 11

##### <a id="generatetoaddress"><a>generatetoaddress nblocks address (maxtries) (algo)

	Mine blocks immediately to a specified address (before the RPC call returns)

	Arguments:
	1. nblocks      (numeric, required) How many blocks are generated immediately.
	2. address      (string, required) The address to send the newly generated bitcoin to.
	3. maxtries     (numeric, optional) How many iterations to try (default = 1000000).
	4. algo         (string, optional) Which mining algorithm to use (default: neoscrypt).

	Result:
	[ blockhashes ]     (array) hashes of blocks generated

	Examples:

	Generate 11 blocks to myaddress
	> xaya-cli generatetoaddress 11 "myaddress"
	If you are running the bitcoin core wallet, you can get a new address to send the newly generated bitcoin to with:
	> xaya-cli getnewaddress 

## == <a id="Mining"><a>Mining ==

##### <a id="createauxblock"><a>createauxblock <address\>

	Create a new block and return information required to merge-mine it.

	Arguments:
	1. address      (string, required) specify coinbase transaction payout address

	Result:
	{
	  "hash"               (string) hash of the created block
	  "chainid"            (numeric) chain ID for this block
	  "algo": "sha256d"
	  "previousblockhash"  (string) hash of the previous block
	  "coinbasevalue"      (numeric) value of the block's coinbase
	  "bits"               (string) compressed target of the block
	  "height"             (numeric) height of the block
	  "_target"            (string) target in reversed byte order, deprecated
	}

	Examples:
	> xaya-cli createauxblock "address"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "createauxblock", "params": ["address"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="creatework"><a>creatework <address\>

	Create a new block and return information required to mine it.

	Arguments:
	1. address      (string, required) specify coinbase transaction payout address

	Result:
	{
	  "hash"               (string) hash of the created block
	  "data"               (string) data to solve (hex encoded)
	  "algo": "neoscrypt"
	  "previousblockhash"  (string) hash of the previous block
	  "coinbasevalue"      (numeric) value of the block's coinbase
	  "bits"               (string) compressed target of the block
	  "height"             (numeric) height of the block
	  "target"             (string) target in reversed byte order, deprecated
	}

	Examples:
	> xaya-cli creatework "address"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "creatework", "params": ["address"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getauxblock"><a>getauxblock (hash auxpow)

	Create or submit a merge-mined block.

	Without arguments, create a new block and return information
	required to merge-mine it.  With arguments, submit a solved
	auxpow for a previously returned block.

	Arguments:
	1. hash      (string, optional) hash of the block to submit
	2. auxpow    (string, optional) serialised auxpow found

	Result (without arguments):
	{
	  "hash"               (string) hash of the created block
	  "chainid"            (numeric) chain ID for this block
	  "algo": "sha256d"
	  "previousblockhash"  (string) hash of the previous block
	  "coinbasevalue"      (numeric) value of the block's coinbase
	  "bits"               (string) compressed target of the block
	  "height"             (numeric) height of the block
	  "_target"            (string) target in reversed byte order, deprecated
	}

	Result (with arguments):
	xxxxx        (boolean) whether the submitted block was correct

	Examples:
	> xaya-cli getauxblock 
	> xaya-cli getauxblock "hash" "serialised auxpow"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getauxblock", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getblocktemplate"><a>getblocktemplate ( TemplateRequest )

	If the request parameters include a 'mode' key, that is used to explicitly select between the default 'template' request or a 'proposal'.
	It returns data needed to construct a block to work on.
	For full specification, see BIPs 22, 23, 9, and 145:
	    https://github.com/bitcoin/bips/blob/master/bip-0022.mediawiki
	    https://github.com/bitcoin/bips/blob/master/bip-0023.mediawiki
	    https://github.com/bitcoin/bips/blob/master/bip-0009.mediawiki#getblocktemplate_changes
	    https://github.com/bitcoin/bips/blob/master/bip-0145.mediawiki

	Arguments:
	1. template_request         (json object, optional) A json object in the following spec
	     {
	       "mode":"template"    (string, optional) This must be set to "template", "proposal" (see BIP 23), or omitted
	       "algo":"algo"        (string, optional) The PoW algo to use (default: neoscrypt)
	       "capabilities":[     (array, optional) A list of strings
		   "support"          (string) client side supported feature, 'longpoll', 'coinbasetxn', 'coinbasevalue', 'proposal', 'serverlist', 'workid'
		   ,...
	       ],
	       "rules":[            (array, optional) A list of strings
		   "support"          (string) client side supported softfork deployment
		   ,...
	       ]
	     }


	Result:
	{
	  "version" : n,                    (numeric) The preferred block version
	  "rules" : [ "rulename", ... ],    (array of strings) specific block rules that are to be enforced
	  "vbavailable" : {                 (json object) set of pending, supported versionbit (BIP 9) softfork deployments
	      "rulename" : bitnumber          (numeric) identifies the bit number as indicating acceptance and readiness for the named softfork rule
	      ,...
	  },
	  "vbrequired" : n,                 (numeric) bit mask of versionbits the server requires set in submissions
	  "previousblockhash" : "xxxx",     (string) The hash of current highest block
	  "transactions" : [                (array) contents of non-coinbase transactions that should be included in the next block
	      {
		 "data" : "xxxx",             (string) transaction data encoded in hexadecimal (byte-for-byte)
		 "txid" : "xxxx",             (string) transaction id encoded in little-endian hexadecimal
		 "hash" : "xxxx",             (string) hash encoded in little-endian hexadecimal (including witness data)
		 "depends" : [                (array) array of numbers 
		     n                          (numeric) transactions before this one (by 1-based index in 'transactions' list) that must be present in the final block if this one is
		     ,...
		 ],
		 "fee": n,                    (numeric) difference in value between transaction inputs and outputs (in satoshis); for coinbase transactions, this is a negative Number of the total collected block fees (ie, not including the block subsidy); if key is not present, fee is unknown and clients MUST NOT assume there isn't one
		 "sigops" : n,                (numeric) total SigOps cost, as counted for purposes of block limits; if key is not present, sigop cost is unknown and clients MUST NOT assume it is zero
		 "weight" : n,                (numeric) total transaction weight, as counted for purposes of block limits
	      }
	      ,...
	  ],
	  "coinbaseaux" : {                 (json object) data that should be included in the coinbase's scriptSig content
	      "flags" : "xx"                  (string) key name is to be ignored, and value included in scriptSig
	  },
	  "coinbasevalue" : n,              (numeric) maximum allowable input to coinbase transaction, including the generation award and transaction fees (in satoshis)
	  "coinbasetxn" : { ... },          (json object) information for coinbase transaction
	  "target" : "xxxx",                (string) The hash target
	  "mintime" : xxx,                  (numeric) The minimum timestamp appropriate for next block time in seconds since epoch (Jan 1 1970 GMT)
	  "mutable" : [                     (array of string) list of ways the block template may be changed 
	     "value"                          (string) A way the block template may be changed, e.g. 'time', 'transactions', 'prevblock'
	     ,...
	  ],
	  "noncerange" : "00000000ffffffff",(string) A range of valid nonces
	  "sigoplimit" : n,                 (numeric) limit of sigops in blocks
	  "sizelimit" : n,                  (numeric) limit of block size
	  "weightlimit" : n,                (numeric) limit of block weight
	  "curtime" : ttt,                  (numeric) current timestamp in seconds since epoch (Jan 1 1970 GMT)
	  "bits" : "xxxxxxxx",              (string) compressed target of next block
	  "algo" : "algo",                  (string) PoW algo to use for this block
	  "height" : n                      (numeric) The height of the next block
	}

	Examples:
	> xaya-cli getblocktemplate {"rules": ["segwit"]}
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [{"rules": ["segwit"]}] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getmininginfo"><a>getmininginfo

	Returns a json object containing mining-related information.
	Result:
	{
	  "blocks": nnn,             (numeric) The current block
	  "currentblockweight": nnn, (numeric) The last block weight
	  "currentblocktx": nnn,     (numeric) The last block transaction
	  "difficulty"               (json object) The current difficulty per algo
	  "networkhashps"            (json object) The network hashes per second for each algo
	  "pooledtx": n              (numeric) The size of the mempool
	  "chain": "xxxx",           (string) current network name as defined in BIP70 (main, test, regtest)
	  "warnings": "..."          (string) any network and blockchain warnings
	}

	Examples:
	> xaya-cli getmininginfo 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getmininginfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getnetworkhashps"><a>getnetworkhashps ( nblocks height )

	Returns the estimated network hashes per second based on the last n blocks.
	Pass in [blocks] to override # of blocks.
	Pass in [height] to estimate the network speed at the time when a certain block was found.

	Arguments:
	1. nblocks     (numeric, optional, default=120) The number of blocks.
	2. height      (numeric, optional, default=-1) To estimate at the time of the given height.

	Result:
	{
	  "sha256d": x,              (numeric) Estimated hashes per second for SHA256D
	  "neoscrypt": x,            (numeric) Estimated hashes per second for Neoscrypt
	}

	Examples:
	> xaya-cli getnetworkhashps 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getnetworkhashps", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getwork"><a>getwork ((hash) data)

	Create or submit a stand-alone mined block.

	Without arguments, create a new block and return information
	required to solve it.  With arguments, submit a solved
	PoW for a previously-returned block.

	If hash is not given, it will be deduced from data.
	This feature is deprecated, though -- prefer to add hash!

	Arguments:
	1. hash      (string, optional) hash of the block to submit
	2. data      (string, optional) solved block header data

	Result (without arguments):
	{
	  "hash"               (string) hash of the created block
	  "data"               (string) data to solve (hex encoded)
	  "algo": "neoscrypt"
	  "previousblockhash"  (string) hash of the previous block
	  "coinbasevalue"      (numeric) value of the block's coinbase
	  "bits"               (string) compressed target of the block
	  "height"             (numeric) height of the block
	  "target"             (string) target in reversed byte order, deprecated
	}

	Result (with arguments):
	xxxxx        (boolean) whether the submitted block was correct

	Examples:
	> xaya-cli getwork 
	> xaya-cli getwork "hash" "solved data"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getwork", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="prioritisetransaction"><a>prioritisetransaction <txid\> <dummy value\> <fee delta\>

	Accepts the transaction into mined blocks at a higher (or lower) priority

	Arguments:
	1. "txid"       (string, required) The transaction id.
	2. dummy          (numeric, optional) API-Compatibility for previous API. Must be zero or null.
			  DEPRECATED. For forward compatibility use named arguments and omit this parameter.
	3. fee_delta      (numeric, required) The fee value (in satoshis) to add (or subtract, if negative).
			  Note, that this value is not a fee rate. It is a value to modify absolute fee of the TX.
			  The fee is not actually paid, only the algorithm for selecting transactions into a block
			  considers the transaction as it would have paid a higher (or lower) fee.

	Result:
	true              (boolean) Returns true

	Examples:
	> xaya-cli prioritisetransaction "txid" 0.0 10000
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "prioritisetransaction", "params": ["txid", 0.0, 10000] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="submitauxblock"><a>submitauxblock <hash\> <auxpow\>

	Submit a solved auxpow for a previously block created by 'createauxblock'.

	Arguments:
	1. hash      (string, required) hash of the block to submit
	2. auxpow    (string, required) serialised auxpow found

	Result:
	xxxxx        (boolean) whether the submitted block was correct

	Examples:
	> xaya-cli submitauxblock "hash" "serialised auxpow"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "submitauxblock", "params": ["hash" "serialised auxpow"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="submitblock"><a>submitblock "hexdata"  ( "dummy" )

	Attempts to submit new block to network.
	See https://en.bitcoin.it/wiki/BIP_0022 for full specification.

	Arguments
	1. "hexdata"        (string, required) the hex-encoded block data to submit
	2. "dummy"          (optional) dummy value, for compatibility with BIP22. This value is ignored.

	Result:

	Examples:
	> xaya-cli submitblock "mydata"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "submitblock", "params": ["mydata"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="submitheader"><a>submitheader "hexdata"

	Decode the given hexdata as a header and submit it as a candidate chain tip if valid.
	Throws when the header is invalid.

	Arguments
	1. "hexdata"        (string, required) the hex-encoded block header data

	Result:
	None
	Examples:
	> xaya-cli submitheader "aabbcc"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "submitheader", "params": ["aabbcc"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="submitwork"><a>submitwork (<hash\>) <data>

	Submit a solved PoW for a block previously created by 'creatework'.

	If <hash> is not given, it will be deduced from <data>.
	This feature is deprecated, though -- prefer to add <hash>!

	Arguments:
	1. hash      (string, optional) hash of the block to submit
	2. data      (string, required) solved block header data

	Result:
	xxxxx        (boolean) whether the submitted block was correct

	Examples:
	> xaya-cli submitwork "hash" "solved data"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "submitwork", "params": ["hash" "solved data"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

## == <a id="Names"><a>Names ==

##### <a id="name_checkdb"><a>name\_checkdb

	Validate the name DB's consistency.

	Roughly between blocks 139,000 and 180,000, this call is expected
	to fail due to the historic 'name stealing' bug.

	Result:
	xxxxx                        (boolean) whether the state is valid

	Examples:
	> xaya-cli name_checkdb 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "name_checkdb", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="name_history"><a>name\_history "name"

	Look up the current and all past data for the given name.  -namehistory must be enabled.

	Arguments:
	1. "name"          (string, required) the name to query for

	Result:
	[
	  {
	    "name": xxxxx,            (string) the requested name
	    "name_encoding": xxxxx,   (string) the encoding of "name"
	    "name_error": xxxxx,      (string) replaces "name" in case there is an error
	    "value": xxxxx,           (string) the name's current value
	    "value_encoding": xxxxx,  (string) the encoding of "value"
	    "value_error": xxxxx,     (string) replaces "value" in case there is an error
	    "txid": xxxxx,            (string) the name's last update tx
	    "vout": xxxxx,            (numeric) the index of the name output in the last update
	    "address": xxxxx,         (string) the address holding the name
	    "ismine": xxxxx,          (boolean) whether the name is owned by the wallet
	    "height": xxxxx,          (numeric) the name's last update height
	  },
	  ...
	]

	Examples:
	> xaya-cli name_history "myname"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "name_history", "params": ["myname"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="name_list"><a>name\_list ("name")

	Show status of names in the wallet.

	Arguments:
	1. "name"          (string, optional) only include this name

	Result:
	[
	  {
	    "name": xxxxx,            (string) the requested name
	    "name_encoding": xxxxx,   (string) the encoding of "name"
	    "name_error": xxxxx,      (string) replaces "name" in case there is an error
	    "value": xxxxx,           (string) the name's current value
	    "value_encoding": xxxxx,  (string) the encoding of "value"
	    "value_error": xxxxx,     (string) replaces "value" in case there is an error
	    "txid": xxxxx,            (string) the name's last update tx
	    "vout": xxxxx,            (numeric) the index of the name output in the last update
	    "address": xxxxx,         (string) the address holding the name
	    "ismine": xxxxx,          (boolean) whether the name is owned by the wallet
	    "height": xxxxx,          (numeric) the name's last update height
	  },
	  ...
	]

	Examples:
	> xaya-cli name_list 
	> xaya-cli name_list "myname"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "name_list", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="name_pending"><a>name\_pending ("name")

	List unconfirmed name operations in the mempool.
	
	If a name is given, only check for operations on this name.

	Arguments:
	1. "name"        (string, optional) only look for this name

	Result:
	[
	  {
	    "name": xxxxx,            (string) the requested name
	    "name_encoding": xxxxx,   (string) the encoding of "name"
	    "name_error": xxxxx,      (string) replaces "name" in case there is an error
	    "value": xxxxx,           (string) the name's current value
	    "value_encoding": xxxxx,  (string) the encoding of "value"
	    "value_error": xxxxx,     (string) replaces "value" in case there is an error
	    "txid": xxxxx,            (string) the name's last update tx
	    "vout": xxxxx,            (numeric) the index of the name output in the last update
	    "address": xxxxx,         (string) the address holding the name
	    "ismine": xxxxx,          (boolean) whether the name is owned by the wallet
	    "op": xxxxx,              (string) the operation being performed
	  },
	  ...
	]
	> xaya-cli name_pending 
	> xaya-cli name_pending "d/domob"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "name_pending", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="name_register"><a>name\_register "name" "value" ("options")

	Register a new name.

	Arguments:
	1. "name"          (string, required) the name to register
	2. "value"         (string, required) value for the name
	3. "options"       (object, optional)
	  {
	    "nameEncoding",           (string) Encoding ("ascii", "utf8" or "hex") of the name argument
	    "valueEncoding",          (string) Encoding ("ascii", "utf8" or "hex") of the value argument
	    "destAddress",            (string) The address to send the name output to
	    "sendCoins":              (object) Addresses to which coins should be sent additionally
	    {
	      "addr1": x,             
	      "addr2": y,             
	      ...
	    }
	  }

	Result:
	"txid"             (string) the name_register's txid

	Examples:
	> xaya-cli name_register "myname", "new-value"
	> xaya-cli name_register "myname", "new-value", "NEX4nME5p3iyNK3gFh4FUeUriHXxEFemo9"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "name_register", "params": ["myname", "new-value"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="name_scan"><a>name\_scan ("start" ("count" ("options")))

List names in the database.

	Arguments:
	1. "start"       (string, optional) skip initially to this name
	2. "count"       (numeric, optional, default=500) stop after this many names
	3. "options"     (object, optional)
	  {
	    "nameEncoding",           (string) Encoding ("ascii", "utf8" or "hex") of the name argument
	    "valueEncoding",          (string) Encoding ("ascii", "utf8" or "hex") of the value argument
	  }

	Result:
	[
	  {
	    "name": xxxxx,            (string) the requested name
	    "name_encoding": xxxxx,   (string) the encoding of "name"
	    "name_error": xxxxx,      (string) replaces "name" in case there is an error
	    "value": xxxxx,           (string) the name's current value
	    "value_encoding": xxxxx,  (string) the encoding of "value"
	    "value_error": xxxxx,     (string) replaces "value" in case there is an error
	    "txid": xxxxx,            (string) the name's last update tx
	    "vout": xxxxx,            (numeric) the index of the name output in the last update
	    "address": xxxxx,         (string) the address holding the name
	    "ismine": xxxxx,          (boolean) whether the name is owned by the wallet
	    "height": xxxxx,          (numeric) the name's last update height
	  },
	  ...
	]

	Examples:
	> xaya-cli name_scan 
	> xaya-cli name_scan "d/abc"
	> xaya-cli name_scan "d/abc" 10
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "name_scan", "params": ["d/abc"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="name_show"><a>name\_show "name"

	Look up the current data for the given name.  Fails if the name doesn't exist.

	Arguments:
	1. "name"          (string, required) the name to query for

	Result:
	{
	  "name": xxxxx,            (string) the requested name
	  "name_encoding": xxxxx,   (string) the encoding of "name"
	  "name_error": xxxxx,      (string) replaces "name" in case there is an error
	  "value": xxxxx,           (string) the name's current value
	  "value_encoding": xxxxx,  (string) the encoding of "value"
	  "value_error": xxxxx,     (string) replaces "value" in case there is an error
	  "txid": xxxxx,            (string) the name's last update tx
	  "vout": xxxxx,            (numeric) the index of the name output in the last update
	  "address": xxxxx,         (string) the address holding the name
	  "ismine": xxxxx,          (boolean) whether the name is owned by the wallet
	  "height": xxxxx,          (numeric) the name's last update height
	}

	Examples:
	> xaya-cli name_show "myname"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "name_show", "params": ["myname"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="name_update"><a>name\_update "name" "value" ("options")

	Update a name and possibly transfer it.

	Arguments:
	1. "name"          (string, required) the name to update
	2. "value"         (string, required) value for the name
	3. "options"       (object, optional)
	  {
	    "nameEncoding",           (string) Encoding ("ascii", "utf8" or "hex") of the name argument
	    "valueEncoding",          (string) Encoding ("ascii", "utf8" or "hex") of the value argument
	    "destAddress",            (string) The address to send the name output to
	    "sendCoins":              (object) Addresses to which coins should be sent additionally
	    {
	      "addr1": x,             
	      "addr2": y,             
	      ...
	    }
	  }

	Result:
	"txid"             (string) the name_update's txid

	Examples:
	> xaya-cli name_update "myname", "new-value"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "name_update", "params": ["myname", "new-value"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="sendtoname"><a>sendtoname "name" amount ( "comment" "comment\_to" subtractfeefromamount replaceable conf\_target "estimate\_mode")

	Send an amount to the owner of a name.  The amount is a real and is rounded to the nearest 0.00000001.

	Arguments:
	1. "name"        (string, required) The name to send to.
	2. "amount"      (numeric, required) The amount in CHI to send. eg 0.1
	3. "comment"     (string, optional) A comment used to store what the transaction is for. 
				     This is not part of the transaction, just kept in your wallet.
	4. "comment-to"  (string, optional) A comment to store the name of the person or organization 
				     to which you're sending the transaction. This is not part of the 
				     transaction, just kept in your wallet.
	5. subtractfeefromamount  (boolean, optional, default=false) The fee will be deducted from the amount being sent.
				     The recipient will receive less CHI than you enter in the amount field.
	6. replaceable            (boolean, optional) Allow this transaction to be replaced by a transaction with higher fees via BIP 125
	7. conf_target            (numeric, optional) Confirmation target (in blocks)
	8. "estimate_mode"      (string, optional, default=UNSET) The fee estimate mode, must be one of:
	       "UNSET"
	       "ECONOMICAL"
	       "CONSERVATIVE"

	Result:
	"transactionid"  (string) The transaction id.

	Examples:
	> xaya-cli sendtoname "id/foobar" 0.1
	> xaya-cli sendtoname "id/foobar" 0.1 "donation" "seans outpost"
	> xaya-cli sendtoname "id/foobar" 0.1 "" "" true
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "sendtoname", "params": ["id/foobar", 0.1, "donation", "seans outpost"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/


## == <a id="Network"><a>Network ==

##### <a id="addnode"><a>addnode "node" "add|remove|onetry"

	Attempts to add or remove a node from the addnode list.
	Or try a connection to a node once.
	Nodes added using addnode (or -connect) are protected from DoS disconnection and are not required to be
	full nodes/support SegWit as other outbound peers are (though such peers will not be synced from).

	Arguments:
	1. "node"     (string, required) The node (see getpeerinfo for nodes)
	2. "command"  (string, required) 'add' to add a node to the list, 'remove' to remove a node from the list, 'onetry' to try a connection to the node once

	Examples:
	> xaya-cli addnode "192.168.0.6:8334" "onetry"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "addnode", "params": ["192.168.0.6:8334", "onetry"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="clearbanned"><a>clearbanned

	Clear all banned IPs.

	Examples:
	> xaya-cli clearbanned 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "clearbanned", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="disconnectnode"><a>disconnectnode "[address]" [nodeid]

	Immediately disconnects from the specified peer node.

	Strictly one out of 'address' and 'nodeid' can be provided to identify the node.

	To disconnect by nodeid, either set 'address' to the empty string, or call using the named 'nodeid' argument only.

	Arguments:
	1. "address"     (string, optional) The IP address/port of the node
	2. "nodeid"      (number, optional) The node ID (see getpeerinfo for node IDs)

	Examples:
	> xaya-cli disconnectnode "192.168.0.6:8333"
	> xaya-cli disconnectnode "" 1
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "disconnectnode", "params": ["192.168.0.6:8333"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "disconnectnode", "params": ["", 1] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getaddednodeinfo"><a>getaddednodeinfo ( "node" )

	Returns information about the given added node, or all added nodes
	(note that onetry addnodes are not listed here)

	Arguments:
	1. "node"   (string, optional) If provided, return information about this specific node, otherwise all nodes are returned.

	Result:
	[
	  {
	    "addednode" : "192.168.0.201",   (string) The node IP address or name (as provided to addnode)
	    "connected" : true|false,          (boolean) If connected
	    "addresses" : [                    (list of objects) Only when connected = true
	       {
		 "address" : "192.168.0.201:8333",  (string) The xaya server IP and port we're connected to
		 "connected" : "outbound"           (string) connection, inbound or outbound
	       }
	     ]
	  }
	  ,...
	]

	Examples:
	> xaya-cli getaddednodeinfo "192.168.0.201"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddednodeinfo", "params": ["192.168.0.201"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getconnectioncount"><a>getconnectioncount

	Returns the number of connections to other nodes.

	Result:
	n          (numeric) The connection count

	Examples:
	> xaya-cli getconnectioncount 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getconnectioncount", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getnettotals"><a>getnettotals

	Returns information about network traffic, including bytes in, bytes out,
	and current time.

	Result:
	{
	  "totalbytesrecv": n,   (numeric) Total bytes received
	  "totalbytessent": n,   (numeric) Total bytes sent
	  "timemillis": t,       (numeric) Current UNIX time in milliseconds
	  "uploadtarget":
	  {
	    "timeframe": n,                         (numeric) Length of the measuring timeframe in seconds
	    "target": n,                            (numeric) Target in bytes
	    "target_reached": true|false,           (boolean) True if target is reached
	    "serve_historical_blocks": true|false,  (boolean) True if serving historical blocks
	    "bytes_left_in_cycle": t,               (numeric) Bytes left in current time cycle
	    "time_left_in_cycle": t                 (numeric) Seconds left in current time cycle
	  }
	}

	Examples:
	> xaya-cli getnettotals 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getnettotals", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getnetworkinfo"><a>getnetworkinfo

	Returns an object containing various state info regarding P2P networking.

	Result:
	{
	  "version": xxxxx,                      (numeric) the server version
	  "subversion": "/Satoshi:x.x.x/",     (string) the server subversion string
	  "protocolversion": xxxxx,              (numeric) the protocol version
	  "localservices": "xxxxxxxxxxxxxxxx", (string) the services we offer to the network
	  "localrelay": true|false,              (bool) true if transaction relay is requested from peers
	  "timeoffset": xxxxx,                   (numeric) the time offset
	  "connections": xxxxx,                  (numeric) the number of connections
	  "networkactive": true|false,           (bool) whether p2p networking is enabled
	  "networks": [                          (array) information per network
	  {
	    "name": "xxx",                     (string) network (ipv4, ipv6 or onion)
	    "limited": true|false,               (boolean) is the network limited using -onlynet?
	    "reachable": true|false,             (boolean) is the network reachable?
	    "proxy": "host:port"               (string) the proxy that is used for this network, or empty if none
	    "proxy_randomize_credentials": true|false,  (string) Whether randomized credentials are used
	  }
	  ,...
	  ],
	  "relayfee": x.xxxxxxxx,                (numeric) minimum relay fee for transactions in CHI/kB
	  "incrementalfee": x.xxxxxxxx,          (numeric) minimum fee increment for mempool limiting or BIP 125 replacement in CHI/kB
	  "localaddresses": [                    (array) list of local addresses
	  {
	    "address": "xxxx",                 (string) network address
	    "port": xxx,                         (numeric) network port
	    "score": xxx                         (numeric) relative score
	  }
	  ,...
	  ]
	  "warnings": "..."                    (string) any network and blockchain warnings
	}

	Examples:
	> xaya-cli getnetworkinfo 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getnetworkinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getnodeaddresses"><a>getnodeaddresses ( count )

	Return known addresses which can potentially be used to find new nodes in the network

	Arguments:
	1. "count"    (numeric, optional) How many addresses to return. Limited to the smaller of 2500 or 23% of all known addresses. (default = 1)

	Result:
	[
	  {
	    "time": ttt,                (numeric) Timestamp in seconds since epoch (Jan 1 1970 GMT) keeping track of when the node was last seen
	    "services": n,              (numeric) The services offered
	    "address": "host",          (string) The address of the node
	    "port": n                   (numeric) The port of the node
	  }
	  ,....
	]

	Examples:
	> xaya-cli getnodeaddresses 8
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getnodeaddresses", "params": [8] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getpeerinfo"><a>getpeerinfo

	Returns data about each connected network node as a json array of objects.

	Result:
	[
	  {
	    "id": n,                   (numeric) Peer index
	    "addr":"host:port",      (string) The IP address and port of the peer
	    "addrbind":"ip:port",    (string) Bind address of the connection to the peer
	    "addrlocal":"ip:port",   (string) Local address as reported by the peer
	    "services":"xxxxxxxxxxxxxxxx",   (string) The services offered
	    "relaytxes":true|false,    (boolean) Whether peer has asked us to relay transactions to it
	    "lastsend": ttt,           (numeric) The time in seconds since epoch (Jan 1 1970 GMT) of the last send
	    "lastrecv": ttt,           (numeric) The time in seconds since epoch (Jan 1 1970 GMT) of the last receive
	    "bytessent": n,            (numeric) The total bytes sent
	    "bytesrecv": n,            (numeric) The total bytes received
	    "conntime": ttt,           (numeric) The connection time in seconds since epoch (Jan 1 1970 GMT)
	    "timeoffset": ttt,         (numeric) The time offset in seconds
	    "pingtime": n,             (numeric) ping time (if available)
	    "minping": n,              (numeric) minimum observed ping time (if any at all)
	    "pingwait": n,             (numeric) ping wait (if non-zero)
	    "version": v,              (numeric) The peer version, such as 70001
	    "subver": "/Satoshi:0.8.5/",  (string) The string version
	    "inbound": true|false,     (boolean) Inbound (true) or Outbound (false)
	    "addnode": true|false,     (boolean) Whether connection was due to addnode/-connect or if it was an automatic/inbound connection
	    "startingheight": n,       (numeric) The starting height (block) of the peer
	    "banscore": n,             (numeric) The ban score
	    "synced_headers": n,       (numeric) The last header we have in common with this peer
	    "synced_blocks": n,        (numeric) The last block we have in common with this peer
	    "inflight": [
	       n,                        (numeric) The heights of blocks we're currently asking from this peer
	       ...
	    ],
	    "whitelisted": true|false, (boolean) Whether the peer is whitelisted
	    "minfeefilter": n,         (numeric) The minimum fee rate for transactions this peer accepts
	    "bytessent_per_msg": {
	       "addr": n,              (numeric) The total bytes sent aggregated by message type
	       ...
	    },
	    "bytesrecv_per_msg": {
	       "addr": n,              (numeric) The total bytes received aggregated by message type
	       ...
	    }
	  }
	  ,...
	]

	Examples:
	> xaya-cli getpeerinfo 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getpeerinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="listbanned"><a>listbanned

	List all banned IPs/Subnets.

	Examples:
	> xaya-cli listbanned 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listbanned", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="ping"><a>ping

	Requests that a ping be sent to all other nodes, to measure ping time.
	Results provided in getpeerinfo, pingtime and pingwait fields are decimal seconds.
	Ping command is handled in queue with all other commands, so it measures processing backlog, not just network ping.

	Examples:
	> xaya-cli ping 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "ping", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="setban"><a>setban "subnet" "add|remove" (bantime) (absolute)

	Attempts to add or remove an IP/Subnet from the banned list.

	Arguments:
	1. "subnet"       (string, required) The IP/Subnet (see getpeerinfo for nodes IP) with an optional netmask (default is /32 = single IP)
	2. "command"      (string, required) 'add' to add an IP/Subnet to the list, 'remove' to remove an IP/Subnet from the list
	3. "bantime"      (numeric, optional) time in seconds how long (or until when if [absolute] is set) the IP is banned (0 or empty means using the default time of 24h which can also be overwritten by the -bantime startup argument)
	4. "absolute"     (boolean, optional) If set, the bantime must be an absolute timestamp in seconds since epoch (Jan 1 1970 GMT)

	Examples:
	> xaya-cli setban "192.168.0.6" "add" 86400
	> xaya-cli setban "192.168.0.0/24" "add"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "setban", "params": ["192.168.0.6", "add", 86400] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="setnetworkactive"><a>setnetworkactive true|false

	Disable/enable all p2p network activity.

	Arguments:
	1. "state"        (boolean, required) true to enable networking, false to disable

## == <a id="Rawtransactions"><a>Rawtransactions ==

##### <a id="combinepsbt"><a>combinepsbt ["psbt",...]

	Combine multiple partially signed Bitcoin transactions into one transaction.
	Implements the Combiner role.

	Arguments:
	1. "txs"                   (string) A json array of base64 strings of partially signed transactions
	    [
	      "psbt"             (string) A base64 string of a PSBT
	      ,...
	    ]

	Result:
	  "psbt"          (string) The base64-encoded partially signed transaction

	Examples:
	> xaya-cli combinepsbt ["mybase64_1", "mybase64_2", "mybase64_3"]

##### <a id="combinerawtransaction"><a>combinerawtransaction ["hexstring",...]

	Combine multiple partially signed transactions into one transaction.
	The combined transaction may be another partially signed transaction or a 
	fully signed transaction.
	Arguments:
	1. "txs"         (string) A json array of hex strings of partially signed transactions
	    [
	      "hexstring"     (string) A transaction hash
	      ,...
	    ]

	Result:
	"hex"            (string) The hex-encoded raw transaction with signature(s)

	Examples:
	> xaya-cli combinerawtransaction ["myhex1", "myhex2", "myhex3"]

##### <a id="converttopsbt"><a>converttopsbt "hexstring" ( permitsigdata iswitness )

	Converts a network serialized transaction to a PSBT. This should be used only with createrawtransaction and fundrawtransaction
	createpsbt and walletcreatefundedpsbt should be used for new applications.

	Arguments:
	1. "hexstring"              (string, required) The hex string of a raw transaction
	2. permitsigdata           (boolean, optional, default=false) If true, any signatures in the input will be discarded and conversion.
				      will continue. If false, RPC will fail if any signatures are present.
	3. iswitness               (boolean, optional) Whether the transaction hex is a serialized witness transaction.
				      If iswitness is not present, heuristic tests will be used in decoding. If true, only witness deserializaion
				      will be tried. If false, only non-witness deserialization will be tried. Only has an effect if
				      permitsigdata is true.

	Result:
	  "psbt"        (string)  The resulting raw transaction (base64-encoded string)

	Examples:

	Create a transaction
	> xaya-cli createrawtransaction "[{\"txid\":\"myid\",\"vout\":0}]" "[{\"data\":\"00010203\"}]"

	Convert the transaction to a PSBT
	> xaya-cli converttopsbt "rawtransaction"

##### <a id="createpsbt"><a>createpsbt [{"txid":"id","vout":n},...] [{"address":amount},{"data":"hex"},...] ( locktime ) ( replaceable )

	Creates a transaction in the Partially Signed Transaction format.
	Implements the Creator role.

	Arguments:
	1. "inputs"                (array, required) A json array of json objects
	     [
	       {
		 "txid":"id",      (string, required) The transaction id
		 "vout":n,         (numeric, required) The output number
		 "sequence":n      (numeric, optional) The sequence number
	       } 
	       ,...
	     ]
	2. "outputs"               (array, required) a json array with outputs (key-value pairs)
	   [
	    {
	      "address": x.xxx,    (obj, optional) A key-value pair. The key (string) is the Xaya address, the value (float or string) is the amount in CHI
	    },
	    {
	      "data": "hex"        (obj, optional) A key-value pair. The key must be "data", the value is hex-encoded data
	    }
	    ,...                     More key-value pairs of the above form. For compatibility reasons, a dictionary, which holds the key-value pairs directly, is also
				     accepted as second parameter.
	   ]
	3. locktime                  (numeric, optional, default=0) Raw locktime. Non-0 value also locktime-activates inputs
	4. replaceable               (boolean, optional, default=false) Marks this transaction as BIP125 replaceable.
				     Allows this transaction to be replaced by a transaction with higher fees. If provided, it is an error if explicit sequence numbers are incompatible.

	Result:
	  "psbt"        (string)  The resulting raw transaction (base64-encoded string)

	Examples:
	> xaya-cli createpsbt "[{\"txid\":\"myid\",\"vout\":0}]" "[{\"data\":\"00010203\"}]"

##### <a id="createrawtransaction"><a>createrawtransaction [{"txid":"id","vout":n},...] [{"address":amount},{"data":"hex"},...] ( locktime ) ( replaceable )

	Create a transaction spending the given inputs and creating new outputs.
	Outputs can be addresses or data.
	Returns hex-encoded raw transaction.
	Note that the transaction's inputs are not signed, and
	it is not stored in the wallet or transmitted to the network.

	Arguments:
	1. "inputs"                (array, required) A json array of json objects
	     [
	       {
		 "txid":"id",      (string, required) The transaction id
		 "vout":n,         (numeric, required) The output number
		 "sequence":n      (numeric, optional) The sequence number
	       } 
	       ,...
	     ]
	2. "outputs"               (array, required) a json array with outputs (key-value pairs)
	   [
	    {
	      "address": x.xxx,    (obj, optional) A key-value pair. The key (string) is the Xaya address, the value (float or string) is the amount in CHI
	    },
	    {
	      "data": "hex"        (obj, optional) A key-value pair. The key must be "data", the value is hex-encoded data
	    }
	    ,...                     More key-value pairs of the above form. For compatibility reasons, a dictionary, which holds the key-value pairs directly, is also
				     accepted as second parameter.
	   ]
	3. locktime                  (numeric, optional, default=0) Raw locktime. Non-0 value also locktime-activates inputs
	4. replaceable               (boolean, optional, default=false) Marks this transaction as BIP125-replaceable.
				     Allows this transaction to be replaced by a transaction with higher fees. If provided, it is an error if explicit sequence numbers are incompatible.

	Result:
	"transaction"              (string) hex string of the transaction

	Examples:
	> xaya-cli createrawtransaction "[{\"txid\":\"myid\",\"vout\":0}]" "[{\"address\":0.01}]"
	> xaya-cli createrawtransaction "[{\"txid\":\"myid\",\"vout\":0}]" "[{\"data\":\"00010203\"}]"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "createrawtransaction", "params": ["[{\"txid\":\"myid\",\"vout\":0}]", "[{\"address\":0.01}]"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "createrawtransaction", "params": ["[{\"txid\":\"myid\",\"vout\":0}]", "[{\"data\":\"00010203\"}]"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="decodepsbt"><a>decodepsbt "psbt"

	Return a JSON object representing the serialized, base64-encoded partially signed Bitcoin transaction.

	Arguments:
	1. "psbt"            (string, required) The PSBT base64 string

	Result:
	{
	  "tx" : {                   (json object) The decoded network-serialized unsigned transaction.
	    ...                                      The layout is the same as the output of decoderawtransaction.
	  },
	  "unknown" : {                (json object) The unknown global fields
	    "key" : "value"            (key-value pair) An unknown key-value pair
	     ...
	  },
	  "inputs" : [                 (array of json objects)
	    {
	      "non_witness_utxo" : {   (json object, optional) Decoded network transaction for non-witness UTXOs
		...
	      },
	      "witness_utxo" : {            (json object, optional) Transaction output for witness UTXOs
		"amount" : x.xxx,           (numeric) The value in CHI
		"scriptPubKey" : {          (json object)
		  "asm" : "asm",            (string) The asm
		  "hex" : "hex",            (string) The hex
		  "type" : "pubkeyhash",    (string) The type, eg 'pubkeyhash'
		  "address" : "address"     (string) Bitcoin address if there is one
		}
	      },
	      "partial_signatures" : {             (json object, optional)
		"pubkey" : "signature",           (string) The public key and signature that corresponds to it.
		,...
	      }
	      "sighash" : "type",                  (string, optional) The sighash type to be used
	      "redeem_script" : {       (json object, optional)
		  "asm" : "asm",            (string) The asm
		  "hex" : "hex",            (string) The hex
		  "type" : "pubkeyhash",    (string) The type, eg 'pubkeyhash'
		}
	      "witness_script" : {       (json object, optional)
		  "asm" : "asm",            (string) The asm
		  "hex" : "hex",            (string) The hex
		  "type" : "pubkeyhash",    (string) The type, eg 'pubkeyhash'
		}
	      "bip32_derivs" : {          (json object, optional)
		"pubkey" : {                     (json object, optional) The public key with the derivation path as the value.
		  "master_fingerprint" : "fingerprint"     (string) The fingerprint of the master key
		  "path" : "path",                         (string) The path
		}
		,...
	      }
	      "final_scriptsig" : {       (json object, optional)
		  "asm" : "asm",            (string) The asm
		  "hex" : "hex",            (string) The hex
		}
	       "final_scriptwitness": ["hex", ...] (array of string) hex-encoded witness data (if any)
	      "unknown" : {                (json object) The unknown global fields
		"key" : "value"            (key-value pair) An unknown key-value pair
		 ...
	      },
	    }
	    ,...
	  ]
	  "outputs" : [                 (array of json objects)
	    {
	      "redeem_script" : {       (json object, optional)
		  "asm" : "asm",            (string) The asm
		  "hex" : "hex",            (string) The hex
		  "type" : "pubkeyhash",    (string) The type, eg 'pubkeyhash'
		}
	      "witness_script" : {       (json object, optional)
		  "asm" : "asm",            (string) The asm
		  "hex" : "hex",            (string) The hex
		  "type" : "pubkeyhash",    (string) The type, eg 'pubkeyhash'
	      }
	      "bip32_derivs" : [          (array of json objects, optional)
		{
		  "pubkey" : "pubkey",                     (string) The public key this path corresponds to
		  "master_fingerprint" : "fingerprint"     (string) The fingerprint of the master key
		  "path" : "path",                         (string) The path
		  }
		}
		,...
	      ],
	      "unknown" : {                (json object) The unknown global fields
		"key" : "value"            (key-value pair) An unknown key-value pair
		 ...
	      },
	    }
	    ,...
	  ]
	  "fee" : fee                      (numeric, optional) The transaction fee paid if all UTXOs slots in the PSBT have been filled.
	}

	Examples:
	> xaya-cli decodepsbt "psbt"

##### <a id="decoderawtransaction"><a>decoderawtransaction "hexstring" ( iswitness )

	Return a JSON object representing the serialized, hex-encoded transaction.

	Arguments:
	1. "hexstring"      (string, required) The transaction hex string
	2. iswitness          (boolean, optional) Whether the transaction hex is a serialized witness transaction
				 If iswitness is not present, heuristic tests will be used in decoding

	Result:
	{
	  "txid" : "id",        (string) The transaction id
	  "hash" : "id",        (string) The transaction hash (differs from txid for witness transactions)
	  "size" : n,             (numeric) The transaction size
	  "vsize" : n,            (numeric) The virtual transaction size (differs from size for witness transactions)
	  "weight" : n,           (numeric) The transaction's weight (between vsize*4 - 3 and vsize*4)
	  "version" : n,          (numeric) The version
	  "locktime" : ttt,       (numeric) The lock time
	  "vin" : [               (array of json objects)
	     {
	       "txid": "id",    (string) The transaction id
	       "vout": n,         (numeric) The output number
	       "scriptSig": {     (json object) The script
		 "asm": "asm",  (string) asm
		 "hex": "hex"   (string) hex
	       },
	       "txinwitness": ["hex", ...] (array of string) hex-encoded witness data (if any)
	       "sequence": n     (numeric) The script sequence number
	     }
	     ,...
	  ],
	  "vout" : [             (array of json objects)
	     {
	       "value" : x.xxx,            (numeric) The value in CHI
	       "n" : n,                    (numeric) index
	       "scriptPubKey" : {          (json object)
		 "asm" : "asm",          (string) the asm
		 "hex" : "hex",          (string) the hex
		 "reqSigs" : n,            (numeric) The required sigs
		 "type" : "pubkeyhash",  (string) The type, eg 'pubkeyhash'
		 "addresses" : [           (json array of string)
		   "CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT"   (string) xaya address
		   ,...
		 ]
	       }
	     }
	     ,...
	  ],
	}

	Examples:
	> xaya-cli decoderawtransaction "hexstring"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "decoderawtransaction", "params": ["hexstring"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="decodescript"><a>decodescript "hexstring"

	Decode a hex-encoded script.

	Arguments:
	1. "hexstring"     (string) the hex-encoded script

	Result:
	{
	  "asm":"asm",   (string) Script public key
	  "hex":"hex",   (string) hex-encoded public key
	  "type":"type", (string) The output type
	  "reqSigs": n,    (numeric) The required signatures
	  "addresses": [   (json array of string)
	     "address"     (string) xaya address
	     ,...
	  ],
	  "p2sh","address" (string) address of P2SH script wrapping this redeem script (not returned if the script is already a P2SH).
	}

	Examples:
	> xaya-cli decodescript "hexstring"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "decodescript", "params": ["hexstring"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="finalizepsbt"><a>finalizepsbt "psbt" ( extract )

	Finalize the inputs of a PSBT. If the transaction is fully signed, it will produce a
	network serialized transaction which can be broadcast with sendrawtransaction. Otherwise a PSBT will be
	created which has the final_scriptSig and final_scriptWitness fields filled for inputs that are complete.
	Implements the Finalizer and Extractor roles.

	Arguments:
	1. "psbt"                 (string) A base64 string of a PSBT
	2. "extract"              (boolean, optional, default=true) If true and the transaction is complete, 
				     extract and return the complete transaction in normal network serialization instead of the PSBT.

	Result:
	{
	  "psbt" : "value",          (string) The base64-encoded partially signed transaction if not extracted
	  "hex" : "value",           (string) The hex-encoded network transaction if extracted
	  "complete" : true|false,   (boolean) If the transaction has a complete set of signatures
	  ]
	}

	Examples:
	> xaya-cli finalizepsbt "psbt"

##### <a id="fundrawtransaction"><a>fundrawtransaction "hexstring" ( options iswitness )

	Add inputs to a transaction until it has enough in value to meet its out value.
	This will not modify existing inputs, and will add at most one change output to the outputs.
	No existing outputs will be modified unless "subtractFeeFromOutputs" is specified.
	Note that inputs which were signed may need to be resigned after completion since in/outputs have been added.
	The inputs added will not be signed, use signrawtransaction for that.
	Note that all existing inputs must have their previous output transaction be in the wallet.
	Note that all inputs selected must be of standard form and P2SH scripts must be
	in the wallet using importaddress or addmultisigaddress (to calculate fees).
	You can see whether this is the case by checking the "solvable" field in the listunspent output.
	Only pay-to-pubkey, multisig, and P2SH versions thereof are currently supported for watch-only

	Arguments:
	1. "hexstring"           (string, required) The hex string of the raw transaction
	2. options                 (object, optional)
	   {
	     "changeAddress"          (string, optional, default pool address) The Xaya address to receive the change
	     "changePosition"         (numeric, optional, default random) The index of the change output
	     "change_type"            (string, optional) The output type to use. Only valid if changeAddress is not specified. Options are "legacy", "p2sh-segwit", and "bech32". Default is set by -changetype.
	     "includeWatching"        (boolean, optional, default false) Also select inputs which are watch only
	     "lockUnspents"           (boolean, optional, default false) Lock selected unspent outputs
	     "feeRate"                (numeric, optional, default not set: makes wallet determine the fee) Set a specific fee rate in CHI/kB
	     "subtractFeeFromOutputs" (array, optional) A json array of integers.
				      The fee will be equally deducted from the amount of each specified output.
				      The outputs are specified by their zero-based index, before any change output is added.
				      Those recipients will receive less CHI than you enter in their corresponding amount field.
				      If no outputs are specified here, the sender pays the fee.
					  [vout_index,...]
	     "replaceable"            (boolean, optional) Marks this transaction as BIP125 replaceable.
				      Allows this transaction to be replaced by a transaction with higher fees
	     "conf_target"            (numeric, optional) Confirmation target (in blocks)
	     "estimate_mode"          (string, optional, default=UNSET) The fee estimate mode, must be one of:
		 "UNSET"
		 "ECONOMICAL"
		 "CONSERVATIVE"
	   }
				 for backward compatibility: passing in a true instead of an object will result in {"includeWatching":true}
	3. iswitness               (boolean, optional) Whether the transaction hex is a serialized witness transaction 
				      If iswitness is not present, heuristic tests will be used in decoding

	Result:
	{
	  "hex":       "value", (string)  The resulting raw transaction (hex-encoded string)
	  "fee":       n,         (numeric) Fee in CHI the resulting transaction pays
	  "changepos": n          (numeric) The position of the added change output, or -1
	}

	Examples:

	Create a transaction with no inputs
	> xaya-cli createrawtransaction "[]" "{\"myaddress\":0.01}"

	Add sufficient unsigned inputs to meet the output value
	> xaya-cli fundrawtransaction "rawtransactionhex"

	Sign the transaction
	> xaya-cli signrawtransaction "fundedtransactionhex"

	Send the transaction
	> xaya-cli sendrawtransaction "signedtransactionhex"

##### <a id="getrawtransaction"><a>getrawtransaction "txid" ( verbose "blockhash" )

	NOTE: By default this function only works for mempool transactions. If the -txindex option is
	enabled, it also works for blockchain transactions. If the block which contains the transaction
	is known, its hash can be provided even for nodes without -txindex. Note that if a blockhash is
	provided, only that block will be searched and if the transaction is in the mempool or other
	blocks, or if this node does not have the given block available, the transaction will not be found.
	DEPRECATED: for now, it also works for transactions with unspent outputs.

	Return the raw transaction data.

	If verbose is 'true', returns an Object with information about 'txid'.
	If verbose is 'false' or omitted, returns a string that is serialized, hex-encoded data for 'txid'.

	Arguments:
	1. "txid"      (string, required) The transaction id
	2. verbose     (bool, optional, default=false) If false, return a string, otherwise return a json object
	3. "blockhash" (string, optional) The block in which to look for the transaction

	Result (if verbose is not set or set to false):
	"data"      (string) The serialized, hex-encoded data for 'txid'

	Result (if verbose is set to true):
	{
	  "in_active_chain": b, (bool) Whether specified block is in the active chain or not (only present with explicit "blockhash" argument)
	  "hex" : "data",       (string) The serialized, hex-encoded data for 'txid'
	  "txid" : "id",        (string) The transaction id (same as provided)
	  "hash" : "id",        (string) The transaction hash (differs from txid for witness transactions)
	  "size" : n,             (numeric) The serialized transaction size
	  "vsize" : n,            (numeric) The virtual transaction size (differs from size for witness transactions)
	  "weight" : n,           (numeric) The transaction's weight (between vsize*4-3 and vsize*4)
	  "version" : n,          (numeric) The version
	  "locktime" : ttt,       (numeric) The lock time
	  "vin" : [               (array of json objects)
	     {
	       "txid": "id",    (string) The transaction id
	       "vout": n,         (numeric) 
	       "scriptSig": {     (json object) The script
		 "asm": "asm",  (string) asm
		 "hex": "hex"   (string) hex
	       },
	       "sequence": n      (numeric) The script sequence number
	       "txinwitness": ["hex", ...] (array of string) hex-encoded witness data (if any)
	     }
	     ,...
	  ],
	  "vout" : [              (array of json objects)
	     {
	       "value" : x.xxx,            (numeric) The value in CHI
	       "n" : n,                    (numeric) index
	       "scriptPubKey" : {          (json object)
		 "asm" : "asm",          (string) the asm
		 "hex" : "hex",          (string) the hex
		 "reqSigs" : n,            (numeric) The required sigs
		 "type" : "pubkeyhash",  (string) The type, eg 'pubkeyhash'
		 "addresses" : [           (json array of string)
		   "address"        (string) xaya address
		   ,...
		 ]
	       }
	     }
	     ,...
	  ],
	  "blockhash" : "hash",   (string) the block hash
	  "confirmations" : n,      (numeric) The confirmations
	  "time" : ttt,             (numeric) The transaction time in seconds since epoch (Jan 1 1970 GMT)
	  "blocktime" : ttt         (numeric) The block time in seconds since epoch (Jan 1 1970 GMT)
	}

	Examples:
	> xaya-cli getrawtransaction "mytxid"
	> xaya-cli getrawtransaction "mytxid" true
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getrawtransaction", "params": ["mytxid", true] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/
	> xaya-cli getrawtransaction "mytxid" false "myblockhash"
	> xaya-cli getrawtransaction "mytxid" true "myblockhash"

##### <a id="namerawtransaction"><a>namerawtransaction "hexstring" vout nameop

	Add a name operation to an existing raw transaction.

	Use createrawtransaction first to create the basic transaction,
	including the required inputs and outputs also for the name.

	Arguments:
	1. "hexstring"       (string, required) The transaction hex string
	2. vout              (numeric, required) The vout of the desired name output
	3. nameop            (object, required) Json object for name operation.
			     The operation can be either of:
	    {
	      "op": "name_register",
	      "name": xxx,         (string, required) The name to register
	      "value": xxx,        (string, required) The new value
	    },
	    {
	      "op": "name_update",
	      "name": xxx,         (string, required) The name to update
	      "value": xxx,        (string, required) The new value
	    }

	Result:
	{
	  "hex": xxx,        (string) Hex string of the updated transaction
	  "rand": xxx,       (string) If this is a name_new, the nonce used to create it
	}
	> xaya-cli namerawtransaction "raw tx hex" 1 "{\"op\":\"name_register\",\"name\":\"my-name\",\"value\":\"new value\"
	> xaya-cli namerawtransaction "raw tx hex" 1 "{\"op\":\"name_update\",\"name\":\"my-name\",\"value\":\"new value\"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "namerawtransaction", "params": ["raw tx hex", 1, "{\"op\":\"name_update\",\"name\":\"my-name\",\"value\":\"new value\"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="sendrawtransaction"><a>sendrawtransaction "hexstring" ( allowhighfees )

	Submits raw transaction (serialized, hex-encoded) to local node and network.

	Also see createrawtransaction and signrawtransactionwithkey calls.

	Arguments:
	1. "hexstring"    (string, required) The hex string of the raw transaction)
	2. allowhighfees    (boolean, optional, default=false) Allow high fees

	Result:
	"hex"             (string) The transaction hash in hex

	Examples:

	Create a transaction
	> xaya-cli createrawtransaction "[{\"txid\" : \"mytxid\",\"vout\":0}]" "{\"myaddress\":0.01}"
	Sign the transaction, and get back the hex
	> xaya-cli signrawtransactionwithwallet "myhex"

	Send the transaction (signed hex)
	> xaya-cli sendrawtransaction "signedhex"

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "sendrawtransaction", "params": ["signedhex"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="signrawtransactionwithkey"><a>signrawtransactionwithkey "hexstring" ["privatekey1",...] ( [{"txid":"id","vout":n,"scriptPubKey":"hex","redeemScript":"hex"},...] sighashtype )

	Sign inputs for raw transaction (serialized, hex-encoded).
	The second argument is an array of base58-encoded private
	keys that will be the only keys used to sign the transaction.
	The third optional argument (may be null) is an array of previous transaction outputs that
	this transaction depends on but may not yet be in the block chain.

	Arguments:
	1. "hexstring"                      (string, required) The transaction hex string
	2. "privkeys"                       (string, required) A json array of base58-encoded private keys for signing
	    [                               (json array of strings)
	      "privatekey"                  (string) private key in base58-encoding
	      ,...
	    ]
	3. "prevtxs"                        (string, optional) An json array of previous dependent transaction outputs
	     [                              (json array of json objects, or 'null' if none provided)
	       {
		 "txid":"id",               (string, required) The transaction id
		 "vout":n,                  (numeric, required) The output number
		 "scriptPubKey": "hex",     (string, required) script key
		 "redeemScript": "hex",     (string, required for P2SH or P2WSH) redeem script
		 "amount": value            (numeric, required) The amount spent
	       }
	       ,...
	    ]
	4. "sighashtype"                    (string, optional, default=ALL) The signature hash type. Must be one of:
	       "ALL"
	       "NONE"
	       "SINGLE"
	       "ALL|ANYONECANPAY"
	       "NONE|ANYONECANPAY"
	       "SINGLE|ANYONECANPAY"

	Result:
	{
	  "hex" : "value",                  (string) The hex-encoded raw transaction with signature(s)
	  "complete" : true|false,          (boolean) If the transaction has a complete set of signatures
	  "errors" : [                      (json array of objects) Script verification errors (if there are any)
	    {
	      "txid" : "hash",              (string) The hash of the referenced, previous transaction
	      "vout" : n,                   (numeric) The index of the output to spent and used as input
	      "scriptSig" : "hex",          (string) The hex-encoded signature script
	      "sequence" : n,               (numeric) Script sequence number
	      "error" : "text"              (string) Verification or signing error related to the input
	    }
	    ,...
	  ]
	}

	Examples:
	> xaya-cli signrawtransactionwithkey "myhex"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "signrawtransactionwithkey", "params": ["myhex"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="testmempoolaccept"><a>testmempoolaccept ["rawtxs"] ( allowhighfees )

	Returns if raw transaction (serialized, hex-encoded) would be accepted by mempool.

	This checks if the transaction violates the consensus or policy rules.

	See sendrawtransaction call.

	Arguments:
	1. ["rawtxs"]       (array, required) An array of hex strings of raw transactions.
						Length must be one for now.
	2. allowhighfees    (boolean, optional, default=false) Allow high fees

	Result:
	[                   (array) The result of the mempool acceptance test for each raw transaction in the input array.
				    Length is exactly one for now.
	 {
	  "txid"           (string) The transaction hash in hex
	  "allowed"        (boolean) If the mempool allows this tx to be inserted
	  "reject-reason"  (string) Rejection string (only present when 'allowed' is false)
	 }
	]

	Examples:

	Create a transaction
	> xaya-cli createrawtransaction "[{\"txid\" : \"mytxid\",\"vout\":0}]" "{\"myaddress\":0.01}"
	Sign the transaction, and get back the hex
	> xaya-cli signrawtransactionwithwallet "myhex"

	Test acceptance of the transaction (signed hex)
	> xaya-cli testmempoolaccept "signedhex"

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "testmempoolaccept", "params": [["signedhex"]] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

## == <a id="Util"><a>Util ==

##### <a id="createmultisig"><a>createmultisig nrequired ["key",...] ( "address\_type" )

	Creates a multi-signature address with n signature of m keys required.
	It returns a json object with the address and redeemScript.

	Arguments:
	1. nrequired                    (numeric, required) The number of required signatures out of the n keys.
	2. "keys"                       (string, required) A json array of hex-encoded public keys
	     [
	       "key"                    (string) The hex-encoded public key
	       ,...
	     ]
	3. "address_type"               (string, optional) The address type to use. Options are "legacy", "p2sh-segwit", and "bech32". Default is legacy.

	Result:
	{
	  "address":"multisigaddress",  (string) The value of the new multisig address.
	  "redeemScript":"script"       (string) The string value of the hex-encoded redemption script.
	}

	Examples:

	Create a multisig address from 2 public keys
	> xaya-cli createmultisig 2 "[\"03789ed0bb717d88f7d321a368d905e7430207ebbd82bd342cf11ae157a7ace5fd\",\"03dbc6764b8884a92e871274b87583e6d5c2a58819473e17e107ef3f6aa5a61626\"]"

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "createmultisig", "params": [2, "[\"03789ed0bb717d88f7d321a368d905e7430207ebbd82bd342cf11ae157a7ace5fd\",\"03dbc6764b8884a92e871274b87583e6d5c2a58819473e17e107ef3f6aa5a61626\"]"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="estimatesmartfee"><a>estimatesmartfee conf\_target ("estimate_mode")

	Estimates the approximate fee per kilobyte needed for a transaction to begin
	confirmation within conf_target blocks if possible and return the number of blocks
	for which the estimate is valid. Uses virtual transaction size as defined
	in BIP 141 (witness data is discounted).

	Arguments:
	1. conf_target     (numeric) Confirmation target in blocks (1 - 1008)
	2. "estimate_mode" (string, optional, default=CONSERVATIVE) The fee estimate mode.
			   Whether to return a more conservative estimate which also satisfies
			   a longer history. A conservative estimate potentially returns a
			   higher feerate and is more likely to be sufficient for the desired
			   target, but is not as responsive to short term drops in the
			   prevailing fee market.  Must be one of:
	       "UNSET"
	       "ECONOMICAL"
	       "CONSERVATIVE"

	Result:
	{
	  "feerate" : x.x,     (numeric, optional) estimate fee rate in CHI/kB
	  "errors": [ str... ] (json array of strings, optional) Errors encountered during processing
	  "blocks" : n         (numeric) block number where estimate was found
	}

	The request target will be clamped between 2 and the highest target
	fee estimation is able to return based on how long it has been running.
	An error is returned if not enough transactions and blocks
	have been observed to make an estimate for any number of blocks.

	Example:
	> xaya-cli estimatesmartfee 6

##### <a id="signmessagewithprivkey"><a>signmessagewithprivkey "privkey" "message"

	Sign a message with the private key of an address

	Arguments:
	1. "privkey"         (string, required) The private key to sign the message with.
	2. "message"         (string, required) The message to create a signature of.

	Result:
	"signature"          (string) The signature of the message encoded in base 64

	Examples:

	Create the signature
	> xaya-cli signmessagewithprivkey "privkey" "my message"

	Verify the signature
	> xaya-cli verifymessage "1D1ZrZNe3JUo7ZycKEYQQiQAWd9y54F4XX" "signature" "my message"

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "signmessagewithprivkey", "params": ["privkey", "my message"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="validateaddress"><a>validateaddress "address"

	Return information about the given Xaya address.
	DEPRECATION WARNING: Parts of this command have been deprecated and moved to getaddressinfo. Clients must
	transition to using getaddressinfo to access this information before upgrading to v0.18. The following deprecated
	fields have moved to getaddressinfo and will only be shown here with -deprecatedrpc=validateaddress: ismine, iswatchonly,
	script, hex, pubkeys, sigsrequired, pubkey, addresses, embedded, iscompressed, account, timestamp, hdkeypath, kdmasterkeyid.

	Arguments:
	1. "address"                    (string, required) The XAYA address to validate

	Result:
	{
	  "isvalid" : true|false,       (boolean) If the address is valid or not. If not, this is the only property returned.
	  "address" : "address",        (string) The address validated
	  "scriptPubKey" : "hex",       (string) The hex-encoded scriptPubKey generated by the address
	  "isscript" : true|false,      (boolean) If the key is a script
	  "iswitness" : true|false,     (boolean) If the address is a witness address
	  "witness_version" : version   (numeric, optional) The version number of the witness program
	  "witness_program" : "hex"     (string, optional) The hex value of the witness program
	}

	Examples:
	> xaya-cli validateaddress "CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "validateaddress", "params": ["CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="verifymessage"><a>verifymessage "address" "signature" "message"

	Verify a signed message

	Arguments:
	1. "address"         (string, required) The XAYA address to use for the signature.
	2. "signature"       (string, required) The signature provided by the signer in base 64 encoding (see signmessage).
	3. "message"         (string, required) The message that was signed.

	Result:
	true|false   (boolean) If the signature is verified or not.

	Examples:

	Unlock the wallet for 30 seconds
	> xaya-cli walletpassphrase "mypassphrase" 30

	Create the signature
	> xaya-cli signmessage "CJ12BVLi6tx2mST1Z4BSANNeztHunz9LT" "my message"

	Verify the signature
	> xaya-cli verifymessage "CJ12BVLi6tx2mST1Z4BSANNeztHunz9LT" "signature" "my message"

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "verifymessage", "params": ["CJ12BVLi6tx2mST1Z4BSANNeztHunz9LT", "signature", "my message"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/


## == <a id="Wallet"><a>Wallet ==


##### <a id="abandontransaction"><a>abandontransaction "txid"

	Mark in-wallet transaction <txid> as abandoned
	This will mark this transaction and all its in-wallet descendants as abandoned which will allow
	for their inputs to be respent.  It can be used to replace "stuck" or evicted transactions.
	It only works on transactions which are not included in a block and are not currently in the mempool.
	It has no effect on transactions which are already abandoned.

	Arguments:
	1. "txid"    (string, required) The transaction id

	Result:

	Examples:
	> xaya-cli abandontransaction "1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "abandontransaction", "params": ["1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="abortrescan"><a>abortrescan

	Stops current wallet rescan triggered by an RPC call, e.g. by an importprivkey call.

	Examples:

	Import a private key
	> xaya-cli importprivkey "mykey"

	Abort the running wallet rescan
	> xaya-cli abortrescan 

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "abortrescan", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="addmultisigaddress"><a>addmultisigaddress nrequired ["key",...] ( "label" "address\_type" )

	Add a nrequired-to-sign multisignature address to the wallet. Requires a new wallet backup.
	Each key is a Xaya address or hex-encoded public key.
	This functionality is only intended for use with non-watchonly addresses.
	See `importaddress` for watchonly p2sh address support.
	If 'label' is specified, assign address to that label.

	Arguments:
	1. nrequired                      (numeric, required) The number of required signatures out of the n keys or addresses.
	2. "keys"                         (string, required) A json array of Xaya addresses or hex-encoded public keys
		 [
		   "address"                  (string) Xaya address or hex-encoded public key
		   ...,
		 ]
	3. "label"                        (string, optional) A label to assign the addresses to.
	4. "address_type"                 (string, optional) The address type to use. Options are "legacy", "p2sh-segwit", and "bech32". Default is set by -addresstype.

	Result:
	{
	  "address":"multisigaddress",    (string) The value of the new multisig address.
	  "redeemScript":"script"         (string) The string value of the hex-encoded redemption script.
	}

	Examples:

	Add a multisig address from 2 addresses
	> xaya-cli addmultisigaddress 2 "[\"CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT\",\"CJ12BVLi6tx2mST1Z4BSANNeztHunz9LT\"]"

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "addmultisigaddress", "params": [2, "[\"CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT\",\"CJ12BVLi6tx2mST1Z4BSANNeztHunz9LT\"]"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="backupwallet"><a>backupwallet "destination"

	Safely copies current wallet file to destination, which can be a directory or a path with filename.

	Arguments:
	1. "destination"   (string) The destination directory or file

	Examples:
	> xaya-cli backupwallet "backup.dat"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "backupwallet", "params": ["backup.dat"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="bumpfee"><a>bumpfee "txid" ( options ) 

	Bumps the fee of an opt-in-RBF transaction T, replacing it with a new transaction B.
	An opt-in RBF transaction with the given txid must be in the wallet.
	The command will pay the additional fee by decreasing (or perhaps removing) its change output.
	If the change output is not big enough to cover the increased fee, the command will currently fail
	instead of adding new inputs to compensate. (A future implementation could improve this.)
	The command will fail if the wallet or mempool contains a transaction that spends one of T's outputs.
	By default, the new fee will be calculated automatically using estimatesmartfee.
	The user can specify a confirmation target for estimatesmartfee.
	Alternatively, the user can specify totalFee, or use RPC settxfee to set a higher fee rate.
	At a minimum, the new fee rate must be high enough to pay an additional new relay fee (incrementalfee
	returned by getnetworkinfo) to enter the node's mempool.

	Arguments:
	1. txid                  (string, required) The txid to be bumped
	2. options               (object, optional)
	   {
		 "confTarget"        (numeric, optional) Confirmation target (in blocks)
		 "totalFee"          (numeric, optional) Total fee (NOT feerate) to pay, in satoshis.
							 In rare cases, the actual fee paid might be slightly higher than the specified
							 totalFee if the tx change output has to be removed because it is too close to
							 the dust threshold.
		 "replaceable"       (boolean, optional, default true) Whether the new transaction should still be
							 marked bip-125 replaceable. If true, the sequence numbers in the transaction will
							 be left unchanged from the original. If false, any input sequence numbers in the
							 original transaction that were less than 0xfffffffe will be increased to 0xfffffffe
							 so the new transaction will not be explicitly bip-125 replaceable (though it may
							 still be replaceable in practice, for example if it has unconfirmed ancestors which
							 are replaceable).
		 "estimate_mode"     (string, optional, default=UNSET) The fee estimate mode, must be one of:
			 "UNSET"
			 "ECONOMICAL"
			 "CONSERVATIVE"
	   }

	Result:
	{
	  "txid":    "value",   (string)  The id of the new transaction
	  "origfee":  n,         (numeric) Fee of the replaced transaction
	  "fee":      n,         (numeric) Fee of the new transaction
	  "errors":  [ str... ] (json array of strings) Errors encountered during processing (may be empty)
	}

	Examples:

	Bump the fee, get the new transaction's txid
	> xaya-cli bumpfee <txid>

##### <a id="createwallet"><a>createwallet "wallet\_name" ( disable\_private_keys )

	Creates and loads a new wallet.

	Arguments:
	1. "wallet_name"          (string, required) The name for the new wallet. If this is a path, the wallet will be created at the path location.
	2. disable_private_keys   (boolean, optional, default: false) Disable the possibility of private keys (only watchonlys are possible in this mode).

	Result:
	{
	  "name" :    <wallet_name>,        (string) The wallet name if created successfully. If the wallet was created using a full path, the wallet_name will be the full path.
	  "warning" : <warning>,            (string) Warning message if wallet was not loaded cleanly.
	}

	Examples:
	> xaya-cli createwallet "testwallet"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "createwallet", "params": ["testwallet"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="dumpprivkey"><a>dumpprivkey "address"

	Reveals the private key corresponding to 'address'.
	Then the importprivkey can be used with this output

	Arguments:
	1. "address"   (string, required) The xaya address for the private key

	Result:
	"key"                (string) The private key

	Examples:
	> xaya-cli dumpprivkey "myaddress"
	> xaya-cli importprivkey "mykey"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "dumpprivkey", "params": ["myaddress"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="dumpwallet"><a>dumpwallet "filename"

	Dumps all wallet keys in a human-readable format to a server-side file. This does not allow overwriting existing files.
	Imported scripts are included in the dumpfile, but corresponding BIP173 addresses, etc. may not be added automatically by importwallet.
	Note that if your wallet contains keys which are not derived from your HD seed (e.g. imported keys), these are not covered by
	only backing up the seed itself, and must be backed up too (e.g. ensure you back up the whole dumpfile).

	Arguments:
	1. "filename"    (string, required) The filename with path (either absolute or relative to bitcoind)

	Result:
	{                           (json object)
	  "filename" : {        (string) The filename with full absolute path
	}

	Examples:
	> xaya-cli dumpwallet "test"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "dumpwallet", "params": ["test"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="encryptwallet"><a>encryptwallet "passphrase"

	Encrypts the wallet with 'passphrase'. This is for first time encryption.
	After this, any calls that interact with private keys such as sending or signing 
	will require the passphrase to be set prior the making these calls.
	Use the walletpassphrase call for this, and then walletlock call.
	If the wallet is already encrypted, use the walletpassphrasechange call.

	Arguments:
	1. "passphrase"    (string) The pass phrase to encrypt the wallet with. It must be at least 1 character, but should be long.

	Examples:

	Encrypt your wallet
	> xaya-cli encryptwallet "my pass phrase"

	Now set the passphrase to use the wallet, such as for signing or sending CHI
	> xaya-cli walletpassphrase "my pass phrase"

	Now we can do something like sign
	> xaya-cli signmessage "address" "test message"

	Now lock the wallet again by removing the passphrase
	> xaya-cli walletlock 

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "encryptwallet", "params": ["my pass phrase"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getaddressesbylabel"><a>getaddressesbylabel "label"

	Returns the list of addresses assigned the specified label.

	Arguments:
	1. "label"  (string, required) The label.

	Result:
	{ (json object with addresses as keys)
	  "address": { (json object with information about address)
		"purpose": "string" (string)  Purpose of address ("send" for sending address, "receive" for receiving address)
	  },...
	}

	Examples:
	> xaya-cli getaddressesbylabel "tabby"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddressesbylabel", "params": ["tabby"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getaddressinfo"><a>getaddressinfo "address"

	Return information about the given Xaya address. Some information requires the address
	to be in the wallet.

	Arguments:
	1. "address"                    (string, required) The Xaya address to get the information of.

	Result:
	{
	  "address" : "address",        (string) The address validated
	  "scriptPubKey" : "hex",       (string) The hex-encoded scriptPubKey generated by the address
	  "ismine" : true|false,        (boolean) If the address is yours or not
	  "solvable" : true|false,      (boolean) If the address is solvable by the wallet
	  "iswatchonly" : true|false,   (boolean) If the address is watchonly
	  "isscript" : true|false,      (boolean) If the key is a script
	  "ischange" : true|false,      (boolean) If the address was used for change output
	  "iswitness" : true|false,     (boolean) If the address is a witness address
	  "witness_version" : version   (numeric, optional) The version number of the witness program
	  "witness_program" : "hex"     (string, optional) The hex value of the witness program
	  "script" : "type"             (string, optional) The output script type. Only if "isscript" is true and the redeemscript is known. Possible types: nonstandard, pubkey, pubkeyhash, scripthash, multisig, nulldata, witness_v0_keyhash, witness_v0_scripthash, witness_unknown
	  "hex" : "hex",                (string, optional) The redeemscript for the p2sh address
	  "pubkeys"                     (string, optional) Array of pubkeys associated with the known redeemscript (only if "script" is "multisig")
		[
		  "pubkey"
		  ,...
		]
	  "sigsrequired" : xxxxx        (numeric, optional) Number of signatures required to spend multisig output (only if "script" is "multisig")
	  "pubkey" : "publickeyhex",    (string, optional) The hex value of the raw public key, for single-key addresses (possibly embedded in P2SH or P2WSH)
	  "embedded" : {...},           (object, optional) Information about the address embedded in P2SH or P2WSH, if relevant and known. It includes all getaddressinfo output fields for the embedded address, excluding metadata ("timestamp", "hdkeypath", "hdseedid") and relation to the wallet ("ismine", "iswatchonly").
	  "iscompressed" : true|false,  (boolean) If the address is compressed
	  "label" :  "label"         (string) The label associated with the address, "" is the default label
	  "timestamp" : timestamp,      (number, optional) The creation time of the key if available in seconds since epoch (Jan 1 1970 GMT)
	  "hdkeypath" : "keypath"       (string, optional) The HD keypath if the key is HD and available
	  "hdseedid" : "<hash160>"      (string, optional) The Hash160 of the HD seed
	  "hdmasterkeyid" : "<hash160>" (string, optional) alias for hdseedid maintained for backwards compatibility. Will be removed in V0.18.
	  "labels"                      (object) Array of labels associated with the address.
		[
		  { (json object of label data)
			"name": "labelname" (string) The label
			"purpose": "string" (string) Purpose of address ("send" for sending address, "receive" for receiving address)
		  },...
		]
	}

	Examples:
	> xaya-cli getaddressinfo "1PSSGeFHDnKNxiEyFrD1wcEaHr9hrQDDWc"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddressinfo", "params": ["1PSSGeFHDnKNxiEyFrD1wcEaHr9hrQDDWc"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getbalance"><a>getbalance ( "(dummy)" minconf include\_watchonly )

	Returns the total available balance.
	The available balance is what the wallet considers currently spendable, and is
	thus affected by options which limit spendability such as -spendzeroconfchange.

	Arguments:
	1. (dummy)           (string, optional) Remains for backward compatibility. Must be excluded or set to "*".
	2. minconf           (numeric, optional, default=0) Only include transactions confirmed at least this many times.
	3. include_watchonly (bool, optional, default=false) Also include balance in watch-only addresses (see 'importaddress')

	Result:
	amount              (numeric) The total amount in CHI received for this wallet.

	Examples:

	The total amount in the wallet with 1 or more confirmations
	> xaya-cli getbalance 

	The total amount in the wallet at least 6 blocks confirmed
	> xaya-cli getbalance "*" 6

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getbalance", "params": ["*", 6] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getnewaddress"><a>getnewaddress ( "label" "address\_type" )

	Returns a new Xaya address for receiving payments.
	If 'label' is specified, it is added to the address book 
	so payments received with the address will be associated with 'label'.

	Arguments:
	1. "label"          (string, optional) The label name for the address to be linked to. If not provided, the default label "" is used. It can also be set to the empty string "" to represent the default label. The label does not need to exist, it will be created if there is no label by the given name.
	2. "address_type"   (string, optional) The address type to use. Options are "legacy", "p2sh-segwit", and "bech32". Default is set by -addresstype.

	Result:
	"address"    (string) The new xaya address

	Examples:
	> xaya-cli getnewaddress 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getnewaddress", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getrawchangeaddress"><a>getrawchangeaddress ( "address\_type" )

	Returns a new Xaya address, for receiving change.
	This is for use with raw transactions, NOT normal use.

	Arguments:
	1. "address_type"           (string, optional) The address type to use. Options are "legacy", "p2sh-segwit", and "bech32". Default is set by -changetype.

	Result:
	"address"    (string) The address

	Examples:
	> xaya-cli getrawchangeaddress 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getrawchangeaddress", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getreceivedbyaddress"><a>getreceivedbyaddress "address" ( minconf )

	Returns the total amount received by the given address in transactions with at least minconf confirmations.

	Arguments:
	1. "address"         (string, required) The xaya address for transactions.
	2. minconf             (numeric, optional, default=1) Only include transactions confirmed at least this many times.

	Result:
	amount   (numeric) The total amount in CHI received at this address.

	Examples:

	The amount from transactions with at least 1 confirmation
	> xaya-cli getreceivedbyaddress "CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT"

	The amount including unconfirmed transactions, zero confirmations
	> xaya-cli getreceivedbyaddress "CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT" 0

	The amount with at least 6 confirmations
	> xaya-cli getreceivedbyaddress "CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT" 6

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getreceivedbyaddress", "params": ["CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT", 6] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getreceivedbylabel"><a>getreceivedbylabel "label" ( minconf )

	Returns the total amount received by addresses with <label> in transactions with at least [minconf] confirmations.

	Arguments:
	1. "label"        (string, required) The selected label, may be the default label using "".
	2. minconf          (numeric, optional, default=1) Only include transactions confirmed at least this many times.

	Result:
	amount              (numeric) The total amount in CHI received for this label.

	Examples:

	Amount received by the default label with at least 1 confirmation
	> xaya-cli getreceivedbylabel ""

	Amount received at the tabby label including unconfirmed amounts with zero confirmations
	> xaya-cli getreceivedbylabel "tabby" 0

	The amount with at least 6 confirmations
	> xaya-cli getreceivedbylabel "tabby" 6

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getreceivedbylabel", "params": ["tabby", 6] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="gettransaction"><a>gettransaction "txid" ( include\_watchonly )

	Get detailed information about in-wallet transaction <txid>

	Arguments:
	1. "txid"                  (string, required) The transaction id
	2. "include_watchonly"     (bool, optional, default=false) Whether to include watch-only addresses in balance calculation and details[]

	Result:
	{
	  "amount" : x.xxx,        (numeric) The transaction amount in CHI
	  "fee": x.xxx,            (numeric) The amount of the fee in CHI. This is negative and only available for the 
								  'send' category of transactions.
	  "confirmations" : n,     (numeric) The number of confirmations
	  "blockhash" : "hash",  (string) The block hash
	  "blockindex" : xx,       (numeric) The index of the transaction in the block that includes it
	  "blocktime" : ttt,       (numeric) The time in seconds since epoch (1 Jan 1970 GMT)
	  "txid" : "transactionid",   (string) The transaction id.
	  "time" : ttt,            (numeric) The transaction time in seconds since epoch (1 Jan 1970 GMT)
	  "timereceived" : ttt,    (numeric) The time received in seconds since epoch (1 Jan 1970 GMT)
	  "bip125-replaceable": "yes|no|unknown",  (string) Whether this transaction could be replaced due to BIP125 (replace-by-fee);
													   may be unknown for unconfirmed transactions not in the mempool
	  "details" : [
		{
		  "address" : "address",          (string) The address involved in the transaction
		  "category" : "send|receive",    (string) The category, either 'send' or 'receive'
		  "amount" : x.xxx,                 (numeric) The amount in CHI
		  "label" : "label",              (string) A comment for the address/transaction, if any
		  "vout" : n,                       (numeric) the vout value
		  "fee": x.xxx,                     (numeric) The amount of the fee in CHI. This is negative and only available for the 
											   'send' category of transactions.
		  "abandoned": xxx                  (bool) 'true' if the transaction has been abandoned (inputs are respendable). Only available for the 
											   'send' category of transactions.
		}
		,...
	  ],
	  "hex" : "data"         (string) Raw data for transaction
	}

	Examples:
	> xaya-cli gettransaction "1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d"
	> xaya-cli gettransaction "1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d" true
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "gettransaction", "params": ["1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="getunconfirmedbalance"><a>getunconfirmedbalance

	Returns the server's total unconfirmed balance

##### <a id="getwalletinfo"><a>getwalletinfo

	Returns an object containing various wallet state info.

	Result:
	{
	  "walletname": xxxxx,               (string) the wallet name
	  "walletversion": xxxxx,            (numeric) the wallet version
	  "balance": xxxxxxx,                (numeric) the total confirmed balance of the wallet in CHI
	  "unconfirmed_balance": xxx,        (numeric) the total unconfirmed balance of the wallet in CHI
	  "immature_balance": xxxxxx,        (numeric) the total immature balance of the wallet in CHI
	  "txcount": xxxxxxx,                (numeric) the total number of transactions in the wallet
	  "keypoololdest": xxxxxx,           (numeric) the timestamp (seconds since Unix epoch) of the oldest pre-generated key in the key pool
	  "keypoolsize": xxxx,               (numeric) how many new keys are pre-generated (only counts external keys)
	  "keypoolsize_hd_internal": xxxx,   (numeric) how many new keys are pre-generated for internal use (used for change outputs, only appears if the wallet is using this feature, otherwise external keys are used)
	  "unlocked_until": ttt,             (numeric) the timestamp in seconds since epoch (midnight Jan 1 1970 GMT) that the wallet is unlocked for transfers, or 0 if the wallet is locked
	  "paytxfee": x.xxxx,                (numeric) the transaction fee configuration, set in CHI/kB
	  "hdseedid": "<hash160>"            (string, optional) the Hash160 of the HD seed (only present when HD is enabled)
	  "hdmasterkeyid": "<hash160>"       (string, optional) alias for hdseedid retained for backwards-compatibility. Will be removed in V0.18.
	  "private_keys_enabled": true|false (boolean) false if privatekeys are disabled for this wallet (enforced watch-only wallet)
	}

	Examples:
	> xaya-cli getwalletinfo 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getwalletinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="importaddress"><a>importaddress "address" ( "label" rescan p2sh )

	Adds an address or script (in hex) that can be watched as if it were in your wallet but cannot be used to spend. Requires a new wallet backup.

	Arguments:
	1. "address"          (string, required) The Bitcoin address (or hex-encoded script)
	2. "label"            (string, optional, default="") An optional label
	3. rescan               (boolean, optional, default=true) Rescan the wallet for transactions
	4. p2sh                 (boolean, optional, default=false) Add the P2SH version of the script as well

	Note: This call can take over an hour to complete if rescan is true, during that time, other rpc calls
	may report that the imported address exists but related transactions are still missing, leading to temporarily incorrect/bogus balances and unspent outputs until rescan completes.
	If you have the full public key, you should call importpubkey instead of this.

	Note: If you import a non-standard raw script in hex form, outputs sending to it will be treated
	as change, and not show up in many RPCs.

	Examples:

	Import an address with rescan
	> xaya-cli importaddress "myaddress"

	Import using a label without rescan
	> xaya-cli importaddress "myaddress" "testing" false

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "importaddress", "params": ["myaddress", "testing", false] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="importmulti"><a>importmulti "requests" ( "options" )

	Import addresses/scripts (with private or public keys, redeem script (P2SH)), rescanning all addresses in one-shot-only (rescan can be disabled via options). Requires a new wallet backup.

	Arguments:
	1. requests     (array, required) Data to be imported
	  [     (array of json objects)
		{
		  "scriptPubKey": "<script>" | { "address":"<address>" }, (string / json, required) Type of scriptPubKey (string for script, json for address)
		  "timestamp": timestamp | "now"                        , (integer / string, required) Creation time of the key in seconds since epoch (Jan 1 1970 GMT),
																  or the string "now" to substitute the current synced blockchain time. The timestamp of the oldest
																  key will determine how far back blockchain rescans need to begin for missing wallet transactions.
																  "now" can be specified to bypass scanning, for keys which are known to never have been used, and
																  0 can be specified to scan the entire blockchain. Blocks up to 2 hours before the earliest key
																  creation time of all keys being imported by the importmulti call will be scanned.
		  "redeemscript": "<script>"                            , (string, optional) Allowed only if the scriptPubKey is a P2SH or P2SH-P2WSH address/scriptPubKey
		  "witnessscript": "<script>"                           , (string, optional) Allowed only if the scriptPubKey is a P2SH-P2WSH or P2WSH address/scriptPubKey
		  "pubkeys": ["<pubKey>", ... ]                         , (array, optional) Array of strings giving pubkeys that must occur in the output or redeemscript
		  "keys": ["<key>", ... ]                               , (array, optional) Array of strings giving private keys whose corresponding public keys must occur in the output or redeemscript
		  "internal": <true>                                    , (boolean, optional, default: false) Stating whether matching outputs should be treated as not incoming payments
		  "watchonly": <true>                                   , (boolean, optional, default: false) Stating whether matching outputs should be considered watched even when they're not spendable, only allowed if keys are empty
		  "label": <label>                                      , (string, optional, default: '') Label to assign to the address, only allowed with internal=false
		}
	  ,...
	  ]
	2. options                 (json, optional)
	  {
		 "rescan": <false>,         (boolean, optional, default: true) Stating if should rescan the blockchain after all imports
	  }

	Note: This call can take over an hour to complete if rescan is true, during that time, other rpc calls
	may report that the imported keys, addresses or scripts exists but related transactions are still missing.

	Examples:
	> xaya-cli importmulti '[{ "scriptPubKey": { "address": "<my address>" }, "timestamp":1455191478 }, { "scriptPubKey": { "address": "<my 2nd address>" }, "label": "example 2", "timestamp": 1455191480 }]'
	> xaya-cli importmulti '[{ "scriptPubKey": { "address": "<my address>" }, "timestamp":1455191478 }]' '{ "rescan": false}'

	Response is an array with the same size as the input that has the execution result :
	  [{ "success": true } , { "success": false, "error": { "code": -1, "message": "Internal Server Error"} }, ... ]

##### <a id="importprivkey"><a>importprivkey "privkey" ( "label" ) ( rescan )

	Adds a private key (as returned by dumpprivkey) to your wallet. Requires a new wallet backup.
	Hint: use importmulti to import more than one private key.

	Arguments:
	1. "privkey"          (string, required) The private key (see dumpprivkey)
	2. "label"            (string, optional, default="") An optional label
	3. rescan               (boolean, optional, default=true) Rescan the wallet for transactions

	Note: This call can take over an hour to complete if rescan is true, during that time, other rpc calls
	may report that the imported key exists but related transactions are still missing, leading to temporarily incorrect/bogus balances and unspent outputs until rescan completes.

	Examples:

	Dump a private key
	> xaya-cli dumpprivkey "myaddress"

	Import the private key with rescan
	> xaya-cli importprivkey "mykey"

	Import using a label and without rescan
	> xaya-cli importprivkey "mykey" "testing" false

	Import using default blank label and without rescan
	> xaya-cli importprivkey "mykey" "" false

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "importprivkey", "params": ["mykey", "testing", false] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="importprunedfunds"><a>importprunedfunds

	Imports funds without rescan. Corresponding address or script must previously be included in wallet. Aimed towards pruned wallets. The end-user is responsible to import additional transactions that subsequently spend the imported outputs or rescan after the point in the blockchain the transaction is included.

	Arguments:
	1. "rawtransaction" (string, required) A raw transaction in hex funding an already-existing address in wallet
	2. "txoutproof"     (string, required) The hex output from gettxoutproof that contains the transaction

##### <a id="importpubkey"><a>importpubkey "pubkey" ( "label" rescan )

	Adds a public key (in hex) that can be watched as if it were in your wallet but cannot be used to spend. Requires a new wallet backup.

	Arguments:
	1. "pubkey"           (string, required) The hex-encoded public key
	2. "label"            (string, optional, default="") An optional label
	3. rescan               (boolean, optional, default=true) Rescan the wallet for transactions

	Note: This call can take over an hour to complete if rescan is true, during that time, other rpc calls
	may report that the imported pubkey exists but related transactions are still missing, leading to temporarily incorrect/bogus balances and unspent outputs until rescan completes.

	Examples:

	Import a public key with rescan
	> xaya-cli importpubkey "mypubkey"

	Import using a label without rescan
	> xaya-cli importpubkey "mypubkey" "testing" false

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "importpubkey", "params": ["mypubkey", "testing", false] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="importwallet"><a>importwallet "filename"

	Imports keys from a wallet dump file (see dumpwallet). Requires a new wallet backup to include imported keys.

	Arguments:
	1. "filename"    (string, required) The wallet file

	Examples:

	Dump the wallet
	> xaya-cli dumpwallet "test"

	Import the wallet
	> xaya-cli importwallet "test"

	Import using the json rpc call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "importwallet", "params": ["test"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="keypoolrefill"><a>keypoolrefill ( newsize )

	Fills the keypool.

	Arguments
	1. newsize     (numeric, optional, default=100) The new keypool size

	Examples:
	> xaya-cli keypoolrefill 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "keypoolrefill", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="listaddressgroupings"><a>listaddressgroupings

	Lists groups of addresses which have had their common ownership
	made public by common use as inputs or as the resulting change
	in past transactions

	Result:
	[
	  [
		[
		  "address",            (string) The xaya address
		  amount,                 (numeric) The amount in CHI
		  "label"               (string, optional) The label
		]
		,...
	  ]
	  ,...
	]

	Examples:
	> xaya-cli listaddressgroupings 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listaddressgroupings", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="listlabels"><a>listlabels ( "purpose" )

	Returns the list of all labels, or labels that are assigned to addresses with a specific purpose.

	Arguments:
	1. "purpose"    (string, optional) Address purpose to list labels for ('send','receive'). An empty string is the same as not providing this argument.

	Result:
	[               (json array of string)
	  "label",      (string) Label name
	  ...
	]

	Examples:

	List all labels
	> xaya-cli listlabels 

	List labels that have receiving addresses
	> xaya-cli listlabels receive

	List labels that have sending addresses
	> xaya-cli listlabels send

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listlabels", "params": [receive] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="listlockunspent"><a>listlockunspent

	Returns list of temporarily unspendable outputs.
	See the lockunspent call to lock and unlock transactions for spending.

	Result:
	[
	  {
		"txid" : "transactionid",     (string) The transaction id locked
		"vout" : n                      (numeric) The vout value
	  }
	  ,...
	]

	Examples:

	List the unspent transactions
	> xaya-cli listunspent 

	Lock an unspent transaction
	> xaya-cli lockunspent false "[{\"txid\":\"a08e6907dbbd3d809776dbfc5d82e371b764ed838b5655e72f463568df1aadf0\",\"vout\":1}]"

	List the locked transactions
	> xaya-cli listlockunspent 

	Unlock the transaction again
	> xaya-cli lockunspent true "[{\"txid\":\"a08e6907dbbd3d809776dbfc5d82e371b764ed838b5655e72f463568df1aadf0\",\"vout\":1}]"

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listlockunspent", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="listreceivedbyaddress"><a>listreceivedbyaddress ( minconf include\_empty include\_watchonly address\_filter )

	List balances by receiving address.

	Arguments:
	1. minconf           (numeric, optional, default=1) The minimum number of confirmations before payments are included.
	2. include_empty     (bool, optional, default=false) Whether to include addresses that haven't received any payments.
	3. include_watchonly (bool, optional, default=false) Whether to include watch-only addresses (see 'importaddress').
	4. address_filter    (string, optional) If present, only return information on this address.

	Result:
	[
	  {
		"involvesWatchonly" : true,        (bool) Only returned if imported addresses were involved in transaction
		"address" : "receivingaddress",  (string) The receiving address
		"amount" : x.xxx,                  (numeric) The total amount in CHI received by the address
		"confirmations" : n,               (numeric) The number of confirmations of the most recent transaction included
		"label" : "label",               (string) The label of the receiving address. The default label is "".
		"txids": [
		   "txid",                         (string) The ids of transactions received with the address 
		   ...
		]
	  }
	  ,...
	]

	Examples:
	> xaya-cli listreceivedbyaddress 
	> xaya-cli listreceivedbyaddress 6 true
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listreceivedbyaddress", "params": [6, true, true] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listreceivedbyaddress", "params": [6, true, true, "1M72Sfpbz1BPpXFHz9m3CdqATR44Jvaydd"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="listreceivedbylabel"><a>listreceivedbylabel ( minconf include\_empty include\_watchonly)

	List received transactions by label.

	Arguments:
	1. minconf           (numeric, optional, default=1) The minimum number of confirmations before payments are included.
	2. include_empty     (bool, optional, default=false) Whether to include labels that haven't received any payments.
	3. include_watchonly (bool, optional, default=false) Whether to include watch-only addresses (see 'importaddress').

	Result:
	[
	  {
		"involvesWatchonly" : true,   (bool) Only returned if imported addresses were involved in transaction
		"amount" : x.xxx,             (numeric) The total amount received by addresses with this label
		"confirmations" : n,          (numeric) The number of confirmations of the most recent transaction included
		"label" : "label"           (string) The label of the receiving address. The default label is "".
	  }
	  ,...
	]

	Examples:
	> xaya-cli listreceivedbylabel 
	> xaya-cli listreceivedbylabel 6 true
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listreceivedbylabel", "params": [6, true, true] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="listsinceblock"><a>listsinceblock ( "blockhash" target\_confirmations include\_watchonly include\_removed )

	Get all transactions in blocks since block [blockhash], or all transactions if omitted.
	If "blockhash" is no longer a part of the main chain, transactions from the fork point onward are included.
	Additionally, if include_removed is set, transactions affecting the wallet which were removed are returned in the "removed" array.

	Arguments:
	1. "blockhash"            (string, optional) The block hash to list transactions since
	2. target_confirmations:    (numeric, optional, default=1) Return the nth block hash from the main chain. e.g. 1 would mean the best block hash. Note: this is not used as a filter, but only affects [lastblock] in the return value
	3. include_watchonly:       (bool, optional, default=false) Include transactions to watch-only addresses (see 'importaddress')
	4. include_removed:         (bool, optional, default=true) Show transactions that were removed due to a reorg in the "removed" array
															   (not guaranteed to work on pruned nodes)

	Result:
	{
	  "transactions": [
		"address":"address",    (string) The address of the transaction. Not present for move transactions (category = move).
		"category":"send|receive",     (string) The transaction category. 'send' has negative amounts, 'receive' has positive amounts.
		"amount": x.xxx,          (numeric) The amount in CHI. This is negative for the 'send' category, and for the 'move' category for moves 
											  outbound. It is positive for the 'receive' category, and for the 'move' category for inbound funds.
		"vout" : n,               (numeric) the vout value
		"fee": x.xxx,             (numeric) The amount of the fee in CHI. This is negative and only available for the 'send' category of transactions.
		"confirmations": n,       (numeric) The number of confirmations for the transaction. Available for 'send' and 'receive' category of transactions.
											  When it's < 0, it means the transaction conflicted that many blocks ago.
		"blockhash": "hashvalue",     (string) The block hash containing the transaction. Available for 'send' and 'receive' category of transactions.
		"blockindex": n,          (numeric) The index of the transaction in the block that includes it. Available for 'send' and 'receive' category of transactions.
		"blocktime": xxx,         (numeric) The block time in seconds since epoch (1 Jan 1970 GMT).
		"txid": "transactionid",  (string) The transaction id. Available for 'send' and 'receive' category of transactions.
		"time": xxx,              (numeric) The transaction time in seconds since epoch (Jan 1 1970 GMT).
		"timereceived": xxx,      (numeric) The time received in seconds since epoch (Jan 1 1970 GMT). Available for 'send' and 'receive' category of transactions.
		"bip125-replaceable": "yes|no|unknown",  (string) Whether this transaction could be replaced due to BIP125 (replace-by-fee);
													   may be unknown for unconfirmed transactions not in the mempool
		"abandoned": xxx,         (bool) 'true' if the transaction has been abandoned (inputs are respendable). Only available for the 'send' category of transactions.
		"comment": "...",       (string) If a comment is associated with the transaction.
		"label" : "label"       (string) A comment for the address/transaction, if any
		"to": "...",            (string) If a comment to is associated with the transaction.
	  ],
	  "removed": [
		<structure is the same as "transactions" above, only present if include_removed=true>
		Note: transactions that were re-added in the active chain will appear as-is in this array, and may thus have a positive confirmation count.
	  ],
	  "lastblock": "lastblockhash"     (string) The hash of the block (target_confirmations-1) from the best block on the main chain. This is typically used to feed back into listsinceblock the next time you call it. So you would generally use a target_confirmations of say 6, so you will be continually re-notified of transactions until they've reached 6 confirmations plus any new ones
	}

	Examples:
	> xaya-cli listsinceblock 
	> xaya-cli listsinceblock "000000000000000bacf66f7497b7dc45ef753ee9a7d38571037cdb1a57f663ad" 6
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listsinceblock", "params": ["000000000000000bacf66f7497b7dc45ef753ee9a7d38571037cdb1a57f663ad", 6] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="listtransactions"><a>listtransactions (dummy count skip include\_watchonly)

	Returns up to 'count' most recent transactions skipping the first 'from' transactions.

	Arguments:
	1. "dummy"    (string, optional) If set, should be "*" for backwards compatibility.
	2. count          (numeric, optional, default=10) The number of transactions to return
	3. skip           (numeric, optional, default=0) The number of transactions to skip
	4. include_watchonly (bool, optional, default=false) Include transactions to watch-only addresses (see 'importaddress')

	Result:
	[
	  {
		"address":"address",    (string) The Xaya address of the transaction.
		"category":"send|receive", (string) The transaction category.
		"amount": x.xxx,          (numeric) The amount in CHI. This is negative for the 'send' category, and is positive
											for the 'receive' category,
		"label": "label",       (string) A comment for the address/transaction, if any
		"vout": n,                (numeric) the vout value
		"fee": x.xxx,             (numeric) The amount of the fee in CHI. This is negative and only available for the 
											 'send' category of transactions.
		"confirmations": n,       (numeric) The number of confirmations for the transaction. Negative confirmations indicate the
											 transaction conflicts with the block chain
		"trusted": xxx,           (bool) Whether we consider the outputs of this unconfirmed transaction safe to spend.
		"blockhash": "hashvalue", (string) The block hash containing the transaction.
		"blockindex": n,          (numeric) The index of the transaction in the block that includes it.
		"blocktime": xxx,         (numeric) The block time in seconds since epoch (1 Jan 1970 GMT).
		"txid": "transactionid", (string) The transaction id.
		"time": xxx,              (numeric) The transaction time in seconds since epoch (midnight Jan 1 1970 GMT).
		"timereceived": xxx,      (numeric) The time received in seconds since epoch (midnight Jan 1 1970 GMT).
		"comment": "...",       (string) If a comment is associated with the transaction.
		"bip125-replaceable": "yes|no|unknown",  (string) Whether this transaction could be replaced due to BIP125 (replace-by-fee);
														 may be unknown for unconfirmed transactions not in the mempool
		"abandoned": xxx          (bool) 'true' if the transaction has been abandoned (inputs are respendable). Only available for the 
											 'send' category of transactions.
	  }
	]

	Examples:

	List the most recent 10 transactions in the systems
	> xaya-cli listtransactions 

	List transactions 100 to 120
	> xaya-cli listtransactions "*" 20 100

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listtransactions", "params": ["*", 20, 100] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="listunspent"><a>listunspent ( minconf maxconf  ["addresses",...] [include\_unsafe] [query\_options])

	Returns array of unspent transaction outputs
	with between minconf and maxconf (inclusive) confirmations.
	Optionally filter to only include txouts paid to specified addresses.

	Arguments:
	1. minconf          (numeric, optional, default=1) The minimum confirmations to filter
	2. maxconf          (numeric, optional, default=9999999) The maximum confirmations to filter
	3. "addresses"      (string) A json array of xaya addresses to filter
		[
		  "address"     (string) xaya address
		  ,...
		]
	4. include_unsafe (bool, optional, default=true) Include outputs that are not safe to spend
					  See description of "safe" attribute below.
	5. query_options    (json, optional) JSON with query options
		{
		  "minimumAmount"    (numeric or string, default=0) Minimum value of each UTXO in CHI
		  "maximumAmount"    (numeric or string, default=unlimited) Maximum value of each UTXO in CHI
		  "maximumCount"     (numeric or string, default=unlimited) Maximum number of UTXOs
		  "minimumSumAmount" (numeric or string, default=unlimited) Minimum sum value of all UTXOs in CHI
		  "includeNames"     (boolean, default=false) Whether to also include name outputs
		}

	Result
	[                   (array of json object)
	  {
		"txid" : "txid",          (string) the transaction id 
		"vout" : n,               (numeric) the vout value
		"address" : "address",    (string) the Xaya address
		"label" : "label",        (string) The associated label, or "" for the default label
		"scriptPubKey" : "key",   (string) the script key
		"amount" : x.xxx,         (numeric) the transaction output amount in CHI
		"confirmations" : n,      (numeric) The number of confirmations
		"redeemScript" : n        (string) The redeemScript if scriptPubKey is P2SH
		"spendable" : xxx,        (bool) Whether we have the private keys to spend this output
		"solvable" : xxx,         (bool) Whether we know how to spend this output, ignoring the lack of keys
		"safe" : xxx              (bool) Whether this output is considered safe to spend. Unconfirmed transactions
								  from outside keys and unconfirmed replacement transactions are considered unsafe
								  and are not eligible for spending by fundrawtransaction and sendtoaddress.
	  }
	  ,...
	]

	Examples
	> xaya-cli listunspent 
	> xaya-cli listunspent 6 9999999 "[\"CZDygWaDAfC3umFjcZVJZ2jpuVLd9n6VWg\",\"CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT\"]"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listunspent", "params": [6, 9999999 "[\"CZDygWaDAfC3umFjcZVJZ2jpuVLd9n6VWg\",\"CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT\"]"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/
	> xaya-cli listunspent 6 9999999 '[]' true '{ "minimumAmount": 0.005 }'
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listunspent", "params": [6, 9999999, [] , true, { "minimumAmount": 0.005 } ] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="listwalletdir"><a>listwalletdir

	Returns a list of wallets in the wallet directory.
	{
	  "wallets" : [                (json array of objects)
		{
		  "name" : "name"          (string) The wallet name
		}
		,...
	  ]
	}

	Examples:
	> xaya-cli listwalletdir 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listwalletdir", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="listwallets"><a>listwallets

	Returns a list of currently loaded wallets.
	For full information on the wallet, use "getwalletinfo"

	Result:
	[                         (json array of strings)
	  "walletname"            (string) the wallet name
	   ...
	]

	Examples:
	> xaya-cli listwallets 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listwallets", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="loadwallet"><a>loadwallet "filename"

	Loads a wallet from a wallet file or directory.
	Note that all wallet command-line options used when starting xayad will be
	applied to the new wallet (eg -zapwallettxes, upgradewallet, rescan, etc).

	Arguments:
	1. "filename"    (string, required) The wallet directory or .dat file.

	Result:
	{
	  "name" :    <wallet_name>,        (string) The wallet name if loaded successfully.
	  "warning" : <warning>,            (string) Warning message if wallet was not loaded cleanly.
	}

	Examples:
	> xaya-cli loadwallet "test.dat"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "loadwallet", "params": ["test.dat"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="lockunspent"><a>lockunspent unlock ([{"txid":"txid","vout":n},...])

	Updates list of temporarily unspendable outputs.
	Temporarily lock (unlock=false) or unlock (unlock=true) specified transaction outputs.
	If no transaction outputs are specified when unlocking then all current locked transaction outputs are unlocked.
	A locked transaction output will not be chosen by automatic coin selection, when spending CHI.
	Locks are stored in memory only. Nodes start with zero locked outputs, and the locked output list
	is always cleared (by virtue of process exit) when a node stops or fails.
	Also see the listunspent call

	Arguments:
	1. unlock            (boolean, required) Whether to unlock (true) or lock (false) the specified transactions
	2. "transactions"  (string, optional) A json array of objects. Each object the txid (string) vout (numeric)
		 [           (json array of json objects)
		   {
			 "txid":"id",    (string) The transaction id
			 "vout": n         (numeric) The output number
		   }
		   ,...
		 ]

	Result:
	true|false    (boolean) Whether the command was successful or not

	Examples:

	List the unspent transactions
	> xaya-cli listunspent 

	Lock an unspent transaction
	> xaya-cli lockunspent false "[{\"txid\":\"a08e6907dbbd3d809776dbfc5d82e371b764ed838b5655e72f463568df1aadf0\",\"vout\":1}]"

	List the locked transactions
	> xaya-cli listlockunspent 

	Unlock the transaction again
	> xaya-cli lockunspent true "[{\"txid\":\"a08e6907dbbd3d809776dbfc5d82e371b764ed838b5655e72f463568df1aadf0\",\"vout\":1}]"

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "lockunspent", "params": [false, "[{\"txid\":\"a08e6907dbbd3d809776dbfc5d82e371b764ed838b5655e72f463568df1aadf0\",\"vout\":1}]"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="removeprunedfunds"><a>removeprunedfunds "txid"

	Deletes the specified transaction from the wallet. Meant for use with pruned wallets and as a companion to importprunedfunds. This will affect wallet balances.

	Arguments:
	1. "txid"           (string, required) The hex-encoded id of the transaction you are deleting

	Examples:
	> xaya-cli removeprunedfunds "a8d0c0184dde994a09ec054286f1ce581bebf46446a512166eae7628734ea0a5"

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "removeprunedfunds", "params": ["a8d0c0184dde994a09ec054286f1ce581bebf46446a512166eae7628734ea0a5"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="rescanblockchain"><a>rescanblockchain ("start\_height") ("stop\_height")

	Rescan the local blockchain for wallet related transactions.

	Arguments:
	1. "start_height"    (numeric, optional) block height where the rescan should start
	2. "stop_height"     (numeric, optional) the last block height that should be scanned

	Result:
	{
	  "start_height"     (numeric) The block height where the rescan has started. If omitted, rescan started from the genesis block.
	  "stop_height"      (numeric) The height of the last rescanned block. If omitted, rescan stopped at the chain tip.
	}

	Examples:
	> xaya-cli rescanblockchain 100000 120000
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "rescanblockchain", "params": [100000, 120000] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="sendmany"><a>sendmany "" {"address":amount,...} ( minconf "comment" ["address",...] replaceable conf\_target "estimate\_mode")

	Send multiple times. Amounts are double-precision floating point numbers.


	Arguments:
	1. "dummy"               (string, required) Must be set to "" for backwards compatibility.
	2. "amounts"             (string, required) A json object with addresses and amounts
		{
		  "address":amount   (numeric or string) The Xaya address is the key, the numeric amount (can be string) in CHI is the value
		  ,...
		}
	3. minconf                 (numeric, optional, default=1) Only use the balance confirmed at least this many times.
	4. "comment"             (string, optional) A comment
	5. subtractfeefrom         (array, optional) A json array with addresses.
							   The fee will be equally deducted from the amount of each selected address.
							   Those recipients will receive less CHI than you enter in their corresponding amount field.
							   If no addresses are specified here, the sender pays the fee.
		[
		  "address"          (string) Subtract fee from this address
		  ,...
		]
	6. replaceable            (boolean, optional) Allow this transaction to be replaced by a transaction with higher fees via BIP 125
	7. conf_target            (numeric, optional) Confirmation target (in blocks)
	8. "estimate_mode"      (string, optional, default=UNSET) The fee estimate mode, must be one of:
		   "UNSET"
		   "ECONOMICAL"
		   "CONSERVATIVE"

	Result:
	"txid"                   (string) The transaction id for the send. Only 1 transaction is created regardless of 
										the number of addresses.

	Examples:

	Send two amounts to two different addresses:
	> xaya-cli sendmany "" "{\"CeLpk96XKcgSpMNk3NVLSDNFUmur17Ng5S\":0.01,\"CJ12BVLi6tx2mST1Z4BSANNeztHunz9LT\":0.02}"

	Send two amounts to two different addresses setting the confirmation and comment:
	> xaya-cli sendmany "" "{\"CeLpk96XKcgSpMNk3NVLSDNFUmur17Ng5S\":0.01,\"CJ12BVLi6tx2mST1Z4BSANNeztHunz9LT\":0.02}" 6 "testing"

	Send two amounts to two different addresses, subtract fee from amount:
	> xaya-cli sendmany "" "{\"CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT\":0.01,\"CJ12BVLi6tx2mST1Z4BSANNeztHunz9LT\":0.02}" 1 "" "[\"CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT\",\"CJ12BVLi6tx2mST1Z4BSANNeztHunz9LT\"]"

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "sendmany", "params": ["", {"CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT":0.01,"CJ12BVLi6tx2mST1Z4BSANNeztHunz9LT":0.02}, 6, "testing"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="sendtoaddress"><a>sendtoaddress "address" amount ( "comment" "comment\_to" subtractfeefromamount replaceable conf\_target "estimate\_mode")

	Send an amount to a given address.

	Arguments:
	1. "address"            (string, required) The xaya address to send to.
	2. "amount"             (numeric or string, required) The amount in CHI to send. eg 0.1
	3. "comment"            (string, optional) A comment used to store what the transaction is for. 
								 This is not part of the transaction, just kept in your wallet.
	4. "comment_to"         (string, optional) A comment to store the name of the person or organization 
								 to which you're sending the transaction. This is not part of the 
								 transaction, just kept in your wallet.
	5. subtractfeefromamount  (boolean, optional, default=false) The fee will be deducted from the amount being sent.
								 The recipient will receive less CHI than you enter in the amount field.
	6. replaceable            (boolean, optional) Allow this transaction to be replaced by a transaction with higher fees via BIP 125
	7. conf_target            (numeric, optional) Confirmation target (in blocks)
	8. "estimate_mode"      (string, optional, default=UNSET) The fee estimate mode, must be one of:
		   "UNSET"
		   "ECONOMICAL"
		   "CONSERVATIVE"

	Result:
	"txid"                  (string) The transaction id.

	Examples:
	> xaya-cli sendtoaddress "CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT" 0.1
	> xaya-cli sendtoaddress "CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT" 0.1 "donation" "seans outpost"
	> xaya-cli sendtoaddress "CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT" 0.1 "" "" true
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "sendtoaddress", "params": ["CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT", 0.1, "donation", "seans outpost"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="sethdseed"><a>sethdseed ( "newkeypool" "seed" )

	Set or generate a new HD wallet seed. Non-HD wallets will not be upgraded to being a HD wallet. Wallets that are already
	HD will have a new HD seed set so that new keys added to the keypool will be derived from this new seed.

	Note that you will need to MAKE A NEW BACKUP of your wallet after setting the HD wallet seed.

	Arguments:
	1. "newkeypool"         (boolean, optional, default=true) Whether to flush old unused addresses, including change addresses, from the keypool and regenerate it.
								 If true, the next address from getnewaddress and change address from getrawchangeaddress will be from this new seed.
								 If false, addresses (including change addresses if the wallet already had HD Chain Split enabled) from the existing
								 keypool will be used until it has been depleted.
	2. "seed"               (string, optional) The WIF private key to use as the new HD seed; if not provided a random seed will be used.
								 The seed value can be retrieved using the dumpwallet command. It is the private key marked hdseed=1

	Examples:
	> xaya-cli sethdseed 
	> xaya-cli sethdseed false
	> xaya-cli sethdseed true "wifkey"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "sethdseed", "params": [true, "wifkey"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="setlabel"><a>setlabel "address" "label"

	Sets the label associated with the given address.

	Arguments:
	1. "address"         (string, required) The Xaya address to be associated with a label.
	2. "label"           (string, required) The label to assign to the address.

	Examples:
	> xaya-cli setlabel "CeLpk96XKcgSpMNk3NVLSDNFUmur17Ng5S" "tabby"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "setlabel", "params": ["CeLpk96XKcgSpMNk3NVLSDNFUmur17Ng5S", "tabby"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="settxfee"><a>settxfee amount

	Set the transaction fee per kB for this wallet. Overrides the global -paytxfee command line parameter.

	Arguments:
	1. amount         (numeric or string, required) The transaction fee in CHI/kB

	Result
	true|false        (boolean) Returns true if successful

	Examples:
	> xaya-cli settxfee 0.00001
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "settxfee", "params": [0.00001] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="signmessage"><a>signmessage "address" "message"

	Sign a message with the private key of an address

	Arguments:
	1. "address"         (string, required) The xaya address to use for the private key.
	2. "message"         (string, required) The message to create a signature of.

	Result:
	"signature"          (string) The signature of the message encoded in base 64

	Examples:

	Unlock the wallet for 30 seconds
	> xaya-cli walletpassphrase "mypassphrase" 30

	Create the signature
	> xaya-cli signmessage "CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT" "my message"

	Verify the signature
	> xaya-cli verifymessage "CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT" "signature" "my message"

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "signmessage", "params": ["CJDPZBVLi6tx2mST1Z4BSANNeztHunz9LT", "my message"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="signrawtransactionwithwallet"><a>signrawtransactionwithwallet "hexstring" ( [{"txid":"id","vout":n,"scriptPubKey":"hex","redeemScript":"hex"},...] sighashtype )

	Sign inputs for raw transaction (serialized, hex-encoded).
	The second optional argument (may be null) is an array of previous transaction outputs that
	this transaction depends on but may not yet be in the block chain.


	Arguments:
	1. "hexstring"                      (string, required) The transaction hex string
	2. "prevtxs"                        (string, optional) An json array of previous dependent transaction outputs
		 [                              (json array of json objects, or 'null' if none provided)
		   {
			 "txid":"id",               (string, required) The transaction id
			 "vout":n,                  (numeric, required) The output number
			 "scriptPubKey": "hex",     (string, required) script key
			 "redeemScript": "hex",     (string, required for P2SH or P2WSH) redeem script
			 "amount": value            (numeric, required) The amount spent
		   }
		   ,...
		]
	3. "sighashtype"                    (string, optional, default=ALL) The signature hash type. Must be one of
		   "ALL"
		   "NONE"
		   "SINGLE"
		   "ALL|ANYONECANPAY"
		   "NONE|ANYONECANPAY"
		   "SINGLE|ANYONECANPAY"

	Result:
	{
	  "hex" : "value",                  (string) The hex-encoded raw transaction with signature(s)
	  "complete" : true|false,          (boolean) If the transaction has a complete set of signatures
	  "errors" : [                      (json array of objects) Script verification errors (if there are any)
		{
		  "txid" : "hash",              (string) The hash of the referenced, previous transaction
		  "vout" : n,                   (numeric) The index of the output to spent and used as input
		  "scriptSig" : "hex",          (string) The hex-encoded signature script
		  "sequence" : n,               (numeric) Script sequence number
		  "error" : "text"              (string) Verification or signing error related to the input
		}
		,...
	  ]
	}

	Examples:
	> xaya-cli signrawtransactionwithwallet "myhex"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "signrawtransactionwithwallet", "params": ["myhex"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="unloadwallet"><a>unloadwallet ( "wallet\_name" )

	Unloads the wallet referenced by the request endpoint otherwise unloads the wallet specified in the argument.
	Specifying the wallet name on a wallet endpoint is invalid.
	Arguments:
	1. "wallet_name"    (string, optional) The name of the wallet to unload.

	Examples:
	> xaya-cli unloadwallet wallet_name
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "unloadwallet", "params": [wallet_name] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="walletcreatefundedpsbt"><a>walletcreatefundedpsbt [{"txid":"id","vout":n},...] [{"address":amount},{"data":"hex"},...] ( locktime ) ( replaceable ) ( options bip32derivs )

	Creates and funds a transaction in the Partially Signed Transaction format. Inputs will be added if supplied inputs are not enough
	Implements the Creator and Updater roles.

	Arguments:
	1. "inputs"                (array, required) A json array of json objects
		 [
		   {
			 "txid":"id",      (string, required) The transaction id
			 "vout":n,         (numeric, required) The output number
			 "sequence":n      (numeric, optional) The sequence number
		   } 
		   ,...
		 ]
	2. "outputs"               (array, required) a json array with outputs (key-value pairs)
	   [
		{
		  "address": x.xxx,    (obj, optional) A key-value pair. The key (string) is the Xaya address, the value (float or string) is the amount in CHI
		},
		{
		  "data": "hex"        (obj, optional) A key-value pair. The key must be "data", the value is hex-encoded data
		}
		,...                     More key-value pairs of the above form. For compatibility reasons, a dictionary, which holds the key-value pairs directly, is also
								 accepted as second parameter.
	   ]
	3. locktime                  (numeric, optional, default=0) Raw locktime. Non-0 value also locktime-activates inputs
								 Allows this transaction to be replaced by a transaction with higher fees. If provided, it is an error if explicit sequence numbers are incompatible.
	4. options                 (object, optional)
	   {
		 "changeAddress"          (string, optional, default pool address) The Xaya address to receive the change
		 "changePosition"         (numeric, optional, default random) The index of the change output
		 "change_type"            (string, optional) The output type to use. Only valid if changeAddress is not specified. Options are "legacy", "p2sh-segwit", and "bech32". Default is set by -changetype.
		 "includeWatching"        (boolean, optional, default false) Also select inputs which are watch only
		 "lockUnspents"           (boolean, optional, default false) Lock selected unspent outputs
		 "feeRate"                (numeric, optional, default not set: makes wallet determine the fee) Set a specific fee rate in CHI/kB
		 "subtractFeeFromOutputs" (array, optional) A json array of integers.
								  The fee will be equally deducted from the amount of each specified output.
								  The outputs are specified by their zero-based index, before any change output is added.
								  Those recipients will receive less CHI than you enter in their corresponding amount field.
								  If no outputs are specified here, the sender pays the fee.
									  [vout_index,...]
		 "replaceable"            (boolean, optional) Marks this transaction as BIP125 replaceable.
								  Allows this transaction to be replaced by a transaction with higher fees
		 "conf_target"            (numeric, optional) Confirmation target (in blocks)
		 "estimate_mode"          (string, optional, default=UNSET) The fee estimate mode, must be one of:
			 "UNSET"
			 "ECONOMICAL"
			 "CONSERVATIVE"
	   }
	5. bip32derivs                    (boolean, optional, default=false) If true, includes the BIP 32 derivation paths for public keys if we know them

	Result:
	{
	  "psbt": "value",        (string)  The resulting raw transaction (base64-encoded string)
	  "fee":       n,         (numeric) Fee in CHI the resulting transaction pays
	  "changepos": n          (numeric) The position of the added change output, or -1
	}

	Examples:

	Create a transaction with no inputs
	> xaya-cli walletcreatefundedpsbt "[{\"txid\":\"myid\",\"vout\":0}]" "[{\"data\":\"00010203\"}]"

##### <a id="walletlock"><a>walletlock

	Removes the wallet encryption key from memory, locking the wallet.
	After calling this method, you will need to call walletpassphrase again
	before being able to call any methods which require the wallet to be unlocked.

	Examples:

	Set the passphrase for 2 minutes to perform a transaction
	> xaya-cli walletpassphrase "my pass phrase" 120

	Perform a send (requires passphrase set)
	> xaya-cli sendtoaddress "1M72Sfpbz1BPpXFHz9m3CdqATR44Jvaydd" 1.0

	Clear the passphrase since we are done before 2 minutes is up
	> xaya-cli walletlock 

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "walletlock", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="walletpassphrase"><a>walletpassphrase "passphrase" timeout

	Stores the wallet decryption key in memory for 'timeout' seconds.
	This is needed prior to performing transactions related to private keys such as sending CHI

	Arguments:
	1. "passphrase"     (string, required) The wallet passphrase
	2. timeout            (numeric, required) The time to keep the decryption key in seconds; capped at 100000000 (~3 years).

	Note:
	Issuing the walletpassphrase command while the wallet is already unlocked will set a new unlock
	time that overrides the old one.

	Examples:

	Unlock the wallet for 60 seconds
	> xaya-cli walletpassphrase "my pass phrase" 60

	Lock the wallet again (before 60 seconds)
	> xaya-cli walletlock 

	As a JSON-RPC call
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "walletpassphrase", "params": ["my pass phrase", 60] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="walletpassphrasechange"><a>walletpassphrasechange "oldpassphrase" "newpassphrase"

	Changes the wallet passphrase from 'oldpassphrase' to 'newpassphrase'.

	Arguments:
	1. "oldpassphrase"      (string) The current passphrase
	2. "newpassphrase"      (string) The new passphrase

	Examples:
	> xaya-cli walletpassphrasechange "old one" "new one"
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "walletpassphrasechange", "params": ["old one", "new one"] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/

##### <a id="walletprocesspsbt"><a>walletprocesspsbt "psbt" ( sign "sighashtype" bip32derivs )

	Update a PSBT with input information from our wallet and then sign inputs
	that we can sign for.


	Arguments:
	1. "psbt"                      (string, required) The transaction base64 string
	2. sign                          (boolean, optional, default=true) Also sign the transaction when updating
	3. "sighashtype"            (string, optional, default=ALL) The signature hash type to sign with if not specified by the PSBT. Must be one of
		   "ALL"
		   "NONE"
		   "SINGLE"
		   "ALL|ANYONECANPAY"
		   "NONE|ANYONECANPAY"
		   "SINGLE|ANYONECANPAY"
	4. bip32derivs                    (boolean, optional, default=false) If true, includes the BIP 32 derivation paths for public keys if we know them

	Result:
	{
	  "psbt" : "value",          (string) The base64-encoded partially signed transaction
	  "complete" : true|false,   (boolean) If the transaction has a complete set of signatures
	  ]
	}

	Examples:
	> xaya-cli walletprocesspsbt "psbt"


## == <a id="Zmq"><a>Zmq ==

##### <a id="getzmqnotifications"><a>getzmqnotifications

	Returns information about the active ZeroMQ notifications.

	Result:
	[
	  {                        (json object)
		"type": "pubhashtx",   (string) Type of notification
		"address": "..."       (string) Address of the publisher
	  },
	  ...
	]

	Examples:
	> xaya-cli getzmqnotifications 
	> curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getzmqnotifications", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:8396/



