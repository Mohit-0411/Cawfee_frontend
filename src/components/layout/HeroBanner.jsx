import React from "react";
import { Link } from "react-router-dom";
import Button from "../UI/Button";
import { MoveRight } from "lucide-react";
import coff from "../../assets/coffee.png";

const HeroBanner = () => {
	return (
		<div className="flex m-5 p-5 mb-20">
			<div className=" flex flex-col items-start  space-y-4">
				<h1 className="flex items-center justify-center text-6xl mb-5 mt-40">
					Introduction to CawFee
				</h1>
				<p>
					Welcome to our charming coffee shop, where we strive to create a warm
					and inviting space for coffee enthusiasts and casual visitors alike.
					Our shop is designed to provide a cozy and comfortable environment,
					enjoying a moment of tranquility amidst the hustle and bustle of the
					day.
				</p>

				<Link to="/products">
					<Button
						type="button"
						className="px-6 py-2.5 mt-6 rounded-lg flex gap-2 text-white font-medium bg-amber-800 hover:bg-amber-950 disabled:bg-gray-400"
					>
						View Menu <MoveRight size={20} className=" mt-1" />
					</Button>
				</Link>
			</div>

			<div className="w-7xl">
				<img
					className=" animate-spin [animation-duration:9s]  "
					src={coff}
					alt="Greek coffee"
				/>
			</div>
		</div>
	);
};

export default HeroBanner;
