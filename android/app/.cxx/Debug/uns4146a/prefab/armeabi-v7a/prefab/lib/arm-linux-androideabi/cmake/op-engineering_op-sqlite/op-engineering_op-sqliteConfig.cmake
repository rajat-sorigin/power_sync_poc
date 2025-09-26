if(NOT TARGET op-engineering_op-sqlite::op-sqlite)
add_library(op-engineering_op-sqlite::op-sqlite SHARED IMPORTED)
set_target_properties(op-engineering_op-sqlite::op-sqlite PROPERTIES
    IMPORTED_LOCATION "/Users/rajatsuthar/Desktop/MyApp/node_modules/@op-engineering/op-sqlite/android/build/intermediates/cxx/Debug/6y4fa5a2/obj/armeabi-v7a/libop-sqlite.so"
    INTERFACE_INCLUDE_DIRECTORIES "/Users/rajatsuthar/Desktop/MyApp/node_modules/@op-engineering/op-sqlite/android/build/headers/op-sqlite"
    INTERFACE_LINK_LIBRARIES ""
)
endif()

