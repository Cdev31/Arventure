import {
    FilterQuery,
    HydratedDocument,
    UpdateQuery
  } from "mongoose";
  
  import User, { IUser } from "../models/Users";
  
  export type UserDocument = HydratedDocument<IUser>;
  
  export class UserServices {
    public async findByEmail(
      email: string
    ): Promise<UserDocument | null> {
      return User.findOne({
        email: email.trim().toLowerCase()
      })
        .select("+password")
        .exec();
    }
  
    public async findById(
      userId: string
    ): Promise<UserDocument | null> {
      return User.findById(userId).exec();
    }
  
    public async findAll(): Promise<UserDocument[]> {
      return User.find()
        .select("-password")
        .exec();
    }
  
    public async findOne(
      filter: FilterQuery<IUser>
    ): Promise<UserDocument | null> {
      return User.findOne(filter).exec();
    }
  
    public async updateById(
      userId: string,
      data: UpdateQuery<IUser>
    ): Promise<UserDocument | null> {
      return User.findByIdAndUpdate(
        userId,
        data,
        {
          new: true,
          runValidators: true
        }
      )
        .select("-password")
        .exec();
    }
  
    public async updateInterestMatrix(
      userId: string,
      topic: keyof IUser["interest_matrix"],
      value: number
    ): Promise<UserDocument | null> {
      const normalizedValue = Math.max(
        0,
        Math.min(10, value)
      );
  
      return User.findByIdAndUpdate(
        userId,
        {
          $set: {
            [`interest_matrix.${topic}`]: normalizedValue
          }
        },
        {
          new: true,
          runValidators: true
        }
      )
        .select("-password")
        .exec();
    }
  
    public async incrementInterest(
      userId: string,
      topic: keyof IUser["interest_matrix"],
      amount: number
    ): Promise<UserDocument | null> {
      const user = await User.findById(userId);
  
      if (!user) {
        return null;
      }
  
      const currentValue =
        user.interest_matrix[topic] ?? 0;
  
      user.interest_matrix[topic] = Math.max(
        0,
        Math.min(10, currentValue + amount)
      );
  
      return user.save();
    }
  
    public async deleteById(
      userId: string
    ): Promise<UserDocument | null> {
      return User.findByIdAndDelete(userId).exec();
    }
  }
  
  export const userService = new UserServices();