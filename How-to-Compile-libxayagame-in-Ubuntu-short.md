# How to Compile libxayagame in Ubuntu 18.04

In this tutorial, we'll compile libxayagame in Ubuntu so that we can use it in other tutorials and even in our own games. 

# Install Prerequisites and Dependencies with apt

	sudo apt-get install build-essential autoconf-archive cmake-curses-gui libtool pkg-config git libjsoncpp-dev libjsonrpccpp-dev libjsonrpccpp-tools libzmq3-dev libsqlite3-dev liblmdb-dev libgoogle-glog-dev libssl-dev libgtest-dev cmake unzip

# Build / Install gflags

Refer to the official instructions here:

https://github.com/gflags/gflags/blob/master/INSTALL.md

Once you've completed that, return back here and continue. 

# Build / Install gtest

	sudo apt-get install libgtest-dev
	sudo apt-get install cmake 
	cd /usr/src/gtest
	sudo cmake CMakeLists.txt
	sudo make -j2
	sudo cp *.a /usr/lib
	export GTEST_CFLAGS="/usr/src/gtest"
	export GTEST_LIBS="/usr/src/gtest"

When you compile libxayagame, it must know where to look for gtest. 
	
	export GTEST_CFLAGS="/usr/src/gtest"
	export GTEST_LIBS="/usr/src/gtest"

You can also enter the location of the gtest libraries into `/etc/environment`. 

	sudo -H gedit /etc/environment

Copy and paste the following on a new line.

	GTEST_CFLAGS="/usr/src/gtest"
	GTEST_LIBS="/usr/src/gtest"

# Build / Install protobuf

	cd ~/
	wget https://github.com/protocolbuffers/protobuf/releases/download/v3.7.0-rc.3/protobuf-cpp-3.7.0-rc-3.zip
	unzip protobuf-cpp-3.7.0-rc-3.zip
	cd ~/protobuf-cpp-3.7.0-rc-3
	./configure
	make
	make check
	sudo make install
	protoc --version

# Build / Install libxayagame

	cd ~/
	git clone https://github.com/xaya/libxayagame.git
	cd ~/libxayagame	
	./autogen.sh
	./configure
	make
	sudo make install


# CONGRATULATIONS! 

Congratulations! You've just built your own GSP using libxayagame. You can now proceed on to the Hello World in C++ tutorial where we'll put libxayagame to good use! 
