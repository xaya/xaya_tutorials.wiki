# How to Compile libxayagame in Ubuntu

In this tutorial, we'll compile libxayagame in Ubuntu so that we can use it in other tutorials and even in our own games. 

This tutorial assumes **a fresh install of Ubuntu 18.04.02 (Bionic Beaver)**. You can get a [VirtualBox VM of that here](https://www.osboxes.org/ubuntu/).

If you use a different Linux distribution, the following may require you to tweak some portions or to use a different installation method. 

If you have troubles, check Trouble Shooting at the end of this tutorial for some possible answers. Otherwise, YPSEIYF (Your Preferred Search Engine Is Your Friend). 

# All Work Done in a Terminal

Note that we'll be working exclusively in a terminal. Open one now. 


# Navigate to Downloads

In your terminal, `cd` to your Downloads folder. We'll work in there. If you choose another folder, just remember that our assumption here is that you're in Downloads, so adjust as required. Navigate there now.

	cd ~/Downloads


# Get Dependencies

There are many dependencies for libxayagame and/or the libraries that it uses. Some of them must be installed from source code. Here we will install those dependencies and link to sources for assistance. 

We will need:

Some prerequisites.

1. build-essential
1. autoconf-archive
1. cmake-curses-gui
1. libtoolize
1. pkg-config
1. git

Other dependencies.

1. Public dependencies of libxayagame 
	1. libjsoncpp-dev
	1. libjsonrpccpp-dev 
	1. libjsonrpccpp-tools
	1. libzmq3-dev
	1. libsqlite3-dev
	1. liblmdb-dev
1. Private dependencies of libxayagame
	1. libgoogle-glog-dev
	1. libssl-dev
	1. libzmq 
1. Other private dependencies
	1. libgflags-dev 
	1. gtest 
	1. gflags
1. Miscellaneous dependencies
	1. protobuf

We'll do those all below. 


# Install Prerequisites and Dependencies

The following will install the prerequisites and dependencies for you. Copy and paste this in your terminal:

	sudo apt-get install build-essential autoconf-archive cmake-curses-gui libtool pkg-config git libjsoncpp-dev libjsonrpccpp-dev libjsonrpccpp-tools libzmq3-dev libsqlite3-dev liblmdb-dev libgoogle-glog-dev libssl-dev

# Install gflags

You cannot use `sudo apt-get install libgflags-dev` because it does not include `pkg-config`. 

**You must build from source.** 

Refer to the official instructions here:

https://github.com/gflags/gflags/blob/master/INSTALL.md

Once you've completed that, return back here and continue. 


**Source Code:**

- https://github.com/gflags/gflags


# Install gtest

Installing gtest only installs the source files. You must then compile the code yourself. The following instructions are from here:

https://www.eriksmistad.no/getting-started-with-google-test-on-ubuntu/

	sudo apt-get install libgtest-dev
	sudo apt-get install cmake # install cmake
	cd /usr/src/gtest
	sudo cmake CMakeLists.txt
	sudo make
	sudo cp *.a /usr/lib

When you compile libxayagame, it must know where to look for gtest. 
	
	export GTEST_CFLAGS="/usr/src/gtest"
	export GTEST_LIBS="/usr/src/gtest"

You can also enter the location of the gtest libraries into `/etc/environment`. 

	sudo -H gedit /etc/environment

Copy and paste the following on a new line.

	GTEST_CFLAGS="/usr/src/gtest"
	GTEST_LIBS="/usr/src/gtest"

Save the file and exit. 

Note: Installing gtest also installs gmock. 

**Source Code:**

- https://github.com/google/googletest

# Install protobuf

The last item on our checklist prior to libxayagame is protobuf.

However, **we must build it from source**. 

It will take quite some time to compile, so get a beverage and a book to read, or [perhaps a YouTube video](https://www.youtube.com/channel/UCUbYY8pe-xKkvNB3fr0AENw/featured) to otherwise keep yourself occupied/entertained. 

In your browser or with wget, download a "cpp" bundle (there are other versions, such as "csharp" and "java", but we're using C++, so make certain to get the proper "cpp" download), such as "[protobuf-cpp-3.7.0-rc-3.tar.gz](https://github.com/protocolbuffers/protobuf/releases/download/v3.7.0-rc.3/protobuf-cpp-3.7.0-rc-3.tar.gz)" from this page:

https://github.com/protocolbuffers/protobuf/releases

Extract the contents of the file into `~/Downloads/protobuf/` and navigate into that folder in your terminal (above we left off in /usr/src/gtest). 

	cd ~/Downloads/protobuf

Make sure that you didn't extract the extra directory depth and that the files are in that folder. 

Compiling will take some time. You can skip the "sudo make check" step to save time. 

	sudo ./configure
	sudo make
	sudo make check
	sudo make install
	sudo ldconfig
	protoc --version

And now... on to libxayagame!

**Source Code:**

- https://github.com/protocolbuffers/protobuf/


# Install libxayagame

We've not got all our dependencies installed and ready. It's time to get started with libxayagame!


Clone the libxayagame repository there and then navigate into it. 

	git clone https://github.com/xaya/libxayagame.git
	cd ~/Downloads/libxayagame	
	./autogen.sh && ./configure && make && sudo make install
	sudo ldconfig


**Source Code:**

- https://github.com/xaya/libxayagame


# CONGRATULATIONS! 

Congratulations! You've just built your own GSP using libxayagame. You can now proceed on to the Hello World in C++ tutorial where we'll put libxayagame to good use! 














































