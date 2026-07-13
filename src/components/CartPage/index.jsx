import BreadcrumbCom from "../BreadcrumbCom";
import EmptyCardError from "../EmptyCardError";
import PageTitle from "../Helpers/PageTitle";
import ProductsTable from "./ProductsTable";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import auth from "../../../utils/auth";
import apiRequest from "../../../utils/apiRequest";
import { toast } from "react-toastify";
import { fetchCart } from "../../store/Cart";
import Link from "next/link";
import isAuth from "../../../Middleware/isAuth";
import languageModel from "../../../utils/languageModel";

function CardPage() {
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.cart);
  const [getCarts, setGetCarts] = useState(null);
  const [langCntnt, setLangCntnt] = useState(null);
  useEffect(() => {
    setLangCntnt(languageModel());
  }, []);
  const deleteItem = (id) => {
    if (auth()) {
      apiRequest
        .deleteCartItem({
          id: id,
          token: auth().access_token,
        })
        .then((res) => {
          toast.warn("Remove from Cart", {
            autoClose: 1000,
          });
          dispatch(fetchCart());
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      return false;
    }
  };
  useEffect(() => {
    if (cart && cart.cartProducts.length > 0) {
      const cartsItems = cart.cartProducts.map((item) => {
        return {
          ...item,
          totalPrice: item.product.offer_price
            ? item.product.offer_price * parseInt(item.qty)
            : item.product.price * parseInt(item.qty),
        };
      });
      setGetCarts(cartsItems);
    } else {
      setGetCarts([]);
    }
  }, [cart]);
  const calCPriceDependQunatity = (id, qyt) => {
    setGetCarts(
      getCarts &&
        getCarts.length > 0 &&
        getCarts.map((cart) => {
          if (cart.id === id) {
            return {
              ...cart,
              totalPrice: cart.product.offer_price
                ? cart.product.offer_price * qyt
                : cart.product.price * qyt,
            };
          }
          return cart;
        })
    );
  };
  const serverReqIncreseQty = (id) => {
    if (auth()) {
      apiRequest.incrementQyt(id, auth().access_token);
      dispatch(fetchCart());
    }
  };
  const serverReqDecreseQyt = (id) => {
    if (auth()) {
      apiRequest.decrementQyt(id, auth().access_token);
      // .then((res) => {
      //   // dispatch(fetchCart());
      // })
      // .catch((err) => {
      //   console.log(err);
      // });
      dispatch(fetchCart());
    }
  };
  const clearCart = async () => {
    if (auth()) {
      setGetCarts([]);
      await apiRequest.clearCart({
        token: auth().access_token,
      });
      dispatch(fetchCart());
    } else {
      return false;
    }
  };

  return (
    <>
      {getCarts && getCarts.length === 0 ? (
        <div className="cart-page-wrapper w-full">
          <div className="container-x mx-auto">
            <BreadcrumbCom
              paths={[
                { name: langCntnt && langCntnt.home, path: "/" },
                { name: langCntnt && langCntnt.cart, path: "/cart" },
              ]}
            />
            <EmptyCardError />
          </div>
        </div>
      ) : (
        <div className="cart-page-wrapper w-full bg-white pb-[60px]">
          <div className="w-full">
            <PageTitle
              title={langCntnt && langCntnt.Your_cart}
              breadcrumb={[
                { name: langCntnt && langCntnt.home, path: "/" },
                { name: langCntnt && langCntnt.cart, path: "/cart" },
              ]}
            />
          </div>
          
          <div className="w-full mt-[23px]">
            <div className="container-x mx-auto flex justify-between items-center mb-5">
              <button onClick={clearCart} type="button">
                <div className="text-sm font-semibold text-qred">
                  {langCntnt && langCntnt.Clear_Cart}
                </div>
              </button>
            </div>
          </div>

          {getCarts &&
            Object.entries(
              getCarts.reduce((acc, item) => {
                const vendorId = item.product.vendor_id || 0;
                const vendorName = item.product.seller ? item.product.seller.shop_name : 'FulfillEc';
                
                if (!acc[vendorId]) acc[vendorId] = { vendorName, items: [] };
                acc[vendorId].items.push(item);
                return acc;
              }, {})
            ).map(([vendorId, group]) => (
              <div key={vendorId} className="w-full mb-12 bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm">
                <div className="container-x mx-auto">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-qgreen rounded-full flex justify-center items-center text-white">
                        <i className="fas fa-store"></i>
                    </div>
                    <h2 className="text-2xl font-bold text-qblack">{group.vendorName}</h2>
                  </div>
                  
                  <div className="bg-white rounded-lg overflow-hidden border border-gray-200">
                    <ProductsTable
                      calCPriceDependQunatity={calCPriceDependQunatity}
                      incrementQty={serverReqIncreseQty}
                      decrementQty={serverReqDecreseQyt}
                      deleteItem={deleteItem}
                      cartItems={group.items}
                      className="mb-0"
                    />
                  </div>
                  
                  <div className="w-full flex justify-end mt-6">
                    <Link href={`/checkout?vendor_id=${vendorId}`}>
                      <div className="group md:w-[320px] w-full bg-qgreen hover:bg-qgreen/90 transition-all rounded-lg h-[56px] flex justify-center items-center cursor-pointer shadow-md">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-white uppercase tracking-wider">
                            {langCntnt ? langCntnt.Proceed_to_Checkout : 'Proceder al Checkout'}
                          </span>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
        </div>
      )}
    </>
  );
}
export default isAuth(CardPage);
